
const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { prisma } = require("../config/db");
const {
  sendOtpEmail,
  sendLoginAlertEmail
} = require("../services/emailService");
const {
  authenticateToken
} = require("../middleware/authMiddleware");
const { emailSendLimiter } = require("../middleware/rateLimiters");
const router = express.Router();

const OTP_EXPIRY_MS = 5 * 60 * 1000;
const RESEND_COOLDOWN_MS = 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function hashOtp(email, otp) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured.");
  }

  return crypto
    .createHmac("sha256", secret)
    .update(`${email}:${otp}`)
    .digest("hex");
}

function createToken(user) {
  return jwt.sign(
    { role: user.role },
    process.env.JWT_SECRET,
    {
      subject: String(user.id),
      expiresIn: "1d",
    }
  );
}

function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    emailVerified: user.emailVerified,
  };
}

async function sendAndSaveOtp(email, purpose = "signup") {
  const now = new Date();
  const existing = await prisma.emailOtp.findUnique({
    where: { email },
  });

  if (
    existing &&
    now.getTime() - new Date(existing.createdAt).getTime() <
      RESEND_COOLDOWN_MS
  ) {
    const error = new Error("Please wait 60 seconds before requesting another OTP.");
    error.status = 429;
    throw error;
  }

  const otp = crypto.randomInt(100000, 1000000).toString();

  await sendOtpEmail(email, otp, purpose);

  await prisma.emailOtp.upsert({
    where: { email },
    create: {
      email,
      codeHash: hashOtp(email, otp),
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
      attempts: 0,
    },
    update: {
      codeHash: hashOtp(email, otp),
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MS),
      attempts: 0,
      createdAt: new Date(),
    },
  });
}

async function checkOtp(email, otp) {
  const record = await prisma.emailOtp.findUnique({
    where: { email },
  });

  if (!record) {
    return { ok: false, message: "OTP not found. Please request a new OTP." };
  }

  if (new Date(record.expiresAt).getTime() < Date.now()) {
    await prisma.emailOtp.deleteMany({ where: { email } });
    return { ok: false, message: "OTP expired. Please request a new OTP." };
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    await prisma.emailOtp.deleteMany({ where: { email } });
    return { ok: false, message: "Too many attempts. Please request a new OTP." };
  }

  const expected = hashOtp(email, otp);
  const actualBuffer = Buffer.from(record.codeHash, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");

  const matches =
    actualBuffer.length === expectedBuffer.length &&
    crypto.timingSafeEqual(actualBuffer, expectedBuffer);

  if (!matches) {
    await prisma.emailOtp.update({
      where: { email },
      data: { attempts: { increment: 1 } },
    });

    return { ok: false, message: "Invalid OTP. Please try again." };
  }

  await prisma.emailOtp.deleteMany({ where: { email } });
  return { ok: true };
}

// SIGNUP: send verification OTP
router.post("/send-otp", emailSendLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    await sendAndSaveOtp(email);

    return res.json({
      success: true,
      message: "Verification OTP sent to your email.",
      email,
    });
  } catch (error) {
    console.error("Send signup OTP failed:", error);
    return res.status(error.status || 500).json({
      success: false,
      message:
        error.status === 429
          ? error.message
          : "Unable to send the OTP. Please check the email configuration and try again.",
    });
  }
});

// SIGNUP: verify email OTP and issue temporary verification token
router.post("/verify-otp", async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const otp = String(req.body?.otp || "").trim();

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Enter your email and the six-digit OTP.",
      });
    }

    const result = await checkOtp(email, otp);

    if (!result.ok) {
      return res.status(400).json({
        success: false,
        message: result.message,
      });
    }

    const verificationToken = jwt.sign(
      { email, purpose: "signup_email_verification" },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    return res.json({
      success: true,
      message: "Email verified successfully.",
      verificationToken,
    });
  } catch (error) {
    console.error("Verify signup OTP failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to verify the OTP right now.",
    });
  }
});

// SIGNUP: create user after email verification
router.post("/signup", async (req, res) => {
  try {
    const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
    const email = normalizeEmail(req.body?.email);
    const password = req.body?.password;
    const role = req.body?.role;
    const verificationToken = req.body?.verificationToken;

    if (!name || !email || typeof password !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required.",
      });
    }

    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        success: false,
        message: "Password must be between 8 and 72 characters.",
      });
    }

    if (!["JOB_SEEKER", "COMPANY"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid account type.",
      });
    }

    if (!verificationToken) {
      return res.status(400).json({
        success: false,
        message: "Please verify your email first.",
      });
    }

    let decoded;

    try {
      decoded = jwt.verify(verificationToken, process.env.JWT_SECRET);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Email verification expired. Please verify your email again.",
      });
    }

    if (
      decoded.purpose !== "signup_email_verification" ||
      decoded.email !== email
    ) {
      return res.status(400).json({
        success: false,
        message: "Email verification does not match this email address.",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role,
        emailVerified: true,
        isActive: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      token: createToken(user),
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Signup failed:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create your account right now.",
    });
  }
});

// LOGIN: check password and send OTP
router.post("/login", emailSendLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const password = req.body?.password;

    if (!email || typeof password !== "string" || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(password, user.passwordHash);

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "This account is disabled. Please contact support.",
      });
    }

    if (!user.emailVerified) {
      return res.status(403).json({
        success: false,
        message: "Please verify your email before logging in.",
      });
    }

    await sendAndSaveOtp(email, "login");

    return res.json({
      success: true,
      otpRequired: true,
      email,
      message: "A login OTP has been sent to your email.",
    });
  } catch (error) {
    console.error("LOGIN ERROR DETAILS:", {
    message: error.message,
    code: error.code,
    name: error.name,
    meta: error.meta,
    stack: error.stack
});

    return res.status(error.status || 500).json({
      success: false,
      message:
        error.status === 429
          ? error.message
          : "Unable to log in right now. Please try again later.",
    });
  }
});

// LOGIN: verify OTP and return JWT
// LOGIN: verify OTP and complete login

// LOGIN: resend OTP
router.post("/resend-login-otp", emailSendLimiter, async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const password = req.body?.password;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // A login code must only go out after the password has been checked,
    // otherwise inbox access alone would be enough to sign in.
    if (typeof password !== "string" || !password) {
      return res.status(400).json({
        success: false,
        message: "Your login details are missing. Go back and enter your password again."
      });
    }

    const user = await prisma.user.findUnique({
      where: { email }
    });

    const passwordMatches = user
      ? await bcrypt.compare(password, user.passwordHash)
      : false;

    if (!user || !passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    if (!user.isActive || !user.emailVerified) {
      return res.status(403).json({
        success: false,
        message: "This account cannot sign in right now. Please contact support."
      });
    }

    await sendAndSaveOtp(email, "login");

    return res.json({
      success: true,
      otpRequired: true,
      email,
      message: "A new login OTP has been sent to your email."
    });

  } catch (error) {
    console.error("Resend login OTP failed:", error);

    return res.status(error.status || 500).json({
      success: false,
      message:
        error.status === 429
          ? error.message
          : "Unable to resend the login OTP. Please try again later."
    });
  }
});


// GET current authenticated user
router.get("/me", async (req, res) => {
  try {
    const authorization = req.headers.authorization || "";
    const token = authorization.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication token is required.",
      });
    }

    let decoded;

    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.sub },
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "User account not found or disabled.",
      });
    }

    return res.json({
      success: true,
      user: publicUser(user),
    });
  } catch (error) {
    console.error("Get current user failed:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve your account right now.",
    });
  }
});


// LOGIN: verify OTP and complete login
router.post("/verify-login-otp", async (req, res) => {
  try {
    const email = normalizeEmail(req.body?.email);
    const otp = String(req.body?.otp || "").trim();

    if (!email || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({
        success: false,
        message: "Enter your email and the six-digit OTP."
      });
    }

    const result = await checkOtp(email, otp);

    if (!result.ok) {
      return res.status(400).json({
        success: false,
        message: result.message
      });
    }

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user || !user.isActive || !user.emailVerified) {
      return res.status(401).json({
        success: false,
        message: "Unable to complete login. Please log in again."
      });
    }

    // Create login notification for student accounts.
    if (user.role === "JOB_SEEKER") {
      try {
        await prisma.notification.create({
          data: {
            userId: user.id,
            title: "New login to your account",
            message:
              "A successful login to your VentrixCarros account was detected.",
            type: "GENERAL"
          }
        });
      } catch (notificationError) {
        console.error(
          "Could not save login notification:",
          notificationError.message
        );
      }
    }

    // Send login alert without delaying login.
    sendLoginAlertEmail(user.email, user.name).catch((emailError) => {
      console.error(
        "Login alert email failed:",
        emailError.message
      );
    });

    return res.json({
      success: true,
      message: "Login successful.",
      token: createToken(user),
      user: publicUser(user)
    });

  } catch (error) {
    console.error("Verify login OTP failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to verify the login OTP right now."
    });
  }
});


// CHANGE PASSWORD: update the authenticated user's password in MySQL
router.put("/change-password", authenticateToken, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body || {};

    if (
      typeof currentPassword !== "string" ||
      typeof newPassword !== "string" ||
      !currentPassword ||
      !newPassword
    ) {
      return res.status(400).json({
        success: false,
        message: "Current password and new password are required."
      });
    }

    if (newPassword.length < 8 || newPassword.length > 72) {
      return res.status(400).json({
        success: false,
        message: "New password must contain between 8 and 72 characters."
      });
    }

    if (currentPassword === newPassword) {
      return res.status(400).json({
        success: false,
        message: "Choose a new password different from your current password."
      });
    }

    // JWT user IDs are CUID strings, not numbers.
    const user = await prisma.user.findUnique({
      where: {
        id: req.auth.userId
      }
    });

    if (!user || !user.isActive) {
      return res.status(404).json({
        success: false,
        message: "User account not found or disabled."
      });
    }

    const passwordMatches = await bcrypt.compare(
      currentPassword,
      user.passwordHash
    );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Your current password is incorrect."
      });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await prisma.user.update({
      where: {
        id: user.id
      },
      data: {
        passwordHash
      }
    });

    return res.status(200).json({
      success: true,
      message: "Password changed successfully."
    });

  } catch (error) {
    console.error("Change password failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to change your password right now."
    });
  }
});

module.exports = router;
