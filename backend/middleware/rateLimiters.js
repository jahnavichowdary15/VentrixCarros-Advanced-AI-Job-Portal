const { rateLimit } = require("express-rate-limit");

// Rate limits rely on req.ip, so server.js must set "trust proxy" when the
// API runs behind Render's proxy. Otherwise every visitor shares one IP.

function limiter({ windowMs, limit, message, skip }) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skip,
    message: {
      success: false,
      message
    }
  });
}

const onlyWrites = (req) => req.method === "GET" || req.method === "OPTIONS";

// General limit for every auth request (login, signup, OTP checks).
const authLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  skip: onlyWrites,
  message: "Too many attempts. Please wait a few minutes and try again."
});

// Stricter limit for routes that send an email, to protect the Resend quota.
const emailSendLimiter = limiter({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  message: "Too many verification emails requested. Please try again later."
});

// Limit for routes that call the AI provider (Groq).
const aiLimiter = limiter({
  windowMs: 60 * 60 * 1000,
  limit: 60,
  skip: onlyWrites,
  message: "You have reached the hourly limit for AI tools. Please try again later."
});

// Limit for initiating OAuth sign-in redirects.
const oauthStartLimiter = limiter({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  message: "Too many sign-in attempts. Please wait a few minutes and try again."
});

module.exports = {
  authLimiter,
  emailSendLimiter,
  aiLimiter,
  oauthStartLimiter
};
