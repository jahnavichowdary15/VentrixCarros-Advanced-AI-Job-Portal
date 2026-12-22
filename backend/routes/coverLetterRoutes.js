
const express = require("express");
const { checkMeaningfulText } = require("../services/inputQuality");
const OpenAI = require("openai");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";

// Protect all cover-letter routes
router.use(authenticateToken);

// POST /api/v1/cover-letters/generate
router.post("/generate", async (req, res) => {
  try {
    const {
      candidateName,
      jobTitle,
      companyName,
      experience,
      skills,
      jobDescription,
      tone,
    } = req.body;

    // Validate required information
    if (
      !candidateName?.trim() ||
      !jobTitle?.trim() ||
      !companyName?.trim() ||
      !experience?.trim() ||
      !jobDescription?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide your name, job title, company, experience, and job description.",
      });
    }

    const textError = checkMeaningfulText({ candidateName, jobTitle, companyName, skills, jobDescription });
    if (textError) {
      return res.status(400).json({ success: false, message: textError });
    }

    const allowedTones = [
      "Professional",
      "Confident",
      "Friendly",
      "Concise",
    ];

    const selectedTone = allowedTones.includes(tone)
      ? tone
      : "Professional";

    const prompt = `
You are an expert professional cover-letter writer.

Write a personalized, high-quality job application cover letter using the information below.

CANDIDATE NAME: ${candidateName}
JOB TITLE: ${jobTitle}
COMPANY NAME: ${companyName}
EXPERIENCE: ${experience}
SKILLS: ${skills || "Not provided"}
JOB DESCRIPTION:
${jobDescription}

WRITING TONE: ${selectedTone}

IMPORTANT INSTRUCTIONS:
1. Address the letter to the company and target job.
2. Connect the candidate's actual skills and experience to the job requirements.
3. Make the letter natural, convincing, and professionally written.
4. Do not invent qualifications, achievements, employment history, or skills.
5. If the candidate is a fresher, emphasize relevant skills, education,
   projects, willingness to learn, and motivation without inventing facts.
6. Avoid generic filler sentences and unnecessary repetition.
7. Use the selected writing tone consistently.
8. Include a suitable opening, body paragraphs, and professional closing.
9. Return only the complete cover letter text.
10. Do not include explanations, Markdown code fences, or labels such as
    "Generated Cover Letter".
`;

    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You write accurate, personalized, professional job application cover letters.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const coverLetter =
      completion.choices?.[0]?.message?.content?.trim();

    if (!coverLetter) {
      return res.status(502).json({
        success: false,
        message: "AI could not generate the cover letter. Please try again.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Cover letter generated successfully.",
      coverLetter,
    });
  } catch (error) {
    console.error("Cover letter generation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate the cover letter. Please try again later.",
    });
  }
});


// POST /api/v1/cover-letters
// Save a generated or user-edited cover letter for the authenticated student.
router.post("/", async (req, res) => {
  try {
    const prisma = req.app.locals.prisma;
    const {
      candidateName,
      jobTitle,
      companyName,
      experience,
      skills,
      jobDescription,
      tone,
      content,
    } = req.body || {};

    if (
      typeof candidateName !== "string" || !candidateName.trim() ||
      typeof jobTitle !== "string" || !jobTitle.trim() ||
      typeof companyName !== "string" || !companyName.trim() ||
      typeof experience !== "string" || !experience.trim() ||
      typeof jobDescription !== "string" || !jobDescription.trim() ||
      typeof content !== "string" || !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Candidate name, job title, company, experience, job description, and cover-letter content are required.",
      });
    }

    const allowedTones = ["Professional", "Confident", "Friendly", "Concise"];
    const selectedTone = allowedTones.includes(tone) ? tone : "Professional";

    const coverLetter = await prisma.coverLetter.create({
      data: {
        userId: req.auth.userId,
        candidateName: candidateName.trim(),
        jobTitle: jobTitle.trim(),
        companyName: companyName.trim(),
        experience: experience.trim(),
        skills: typeof skills === "string" ? skills.trim() : null,
        jobDescription: jobDescription.trim(),
        tone: selectedTone,
        content: content.trim(),
      },
      select: {
        id: true,
        candidateName: true,
        jobTitle: true,
        companyName: true,
        tone: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Cover letter saved successfully.",
      coverLetter,
    });
  } catch (error) {
    console.error("Save cover letter error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to save the cover letter. Please try again later.",
    });
  }
});

// GET /api/v1/cover-letters
// Return only the authenticated student's saved cover letters.
router.get("/", async (req, res) => {
  try {
    const prisma = req.app.locals.prisma;
    const coverLetters = await prisma.coverLetter.findMany({
      where: { userId: req.auth.userId },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        candidateName: true,
        jobTitle: true,
        companyName: true,
        tone: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({ success: true, coverLetters });
  } catch (error) {
    console.error("List cover letters error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve saved cover letters.",
    });
  }
});

// GET /api/v1/cover-letters/:id
router.get("/:id", async (req, res) => {
  try {
    const prisma = req.app.locals.prisma;
    const coverLetter = await prisma.coverLetter.findFirst({
      where: { id: req.params.id, userId: req.auth.userId },
    });

    if (!coverLetter) {
      return res.status(404).json({
        success: false,
        message: "Cover letter not found.",
      });
    }

    return res.json({ success: true, coverLetter });
  } catch (error) {
    console.error("Get cover letter error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to retrieve the cover letter.",
    });
  }
});

// PUT /api/v1/cover-letters/:id
// Save edits made in the browser preview.
router.put("/:id", async (req, res) => {
  try {
    const prisma = req.app.locals.prisma;
    const { content } = req.body || {};

    if (typeof content !== "string" || !content.trim()) {
      return res.status(400).json({
        success: false,
        message: "Cover-letter content is required.",
      });
    }

    const existing = await prisma.coverLetter.findFirst({
      where: { id: req.params.id, userId: req.auth.userId },
      select: { id: true },
    });

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: "Cover letter not found.",
      });
    }

    const coverLetter = await prisma.coverLetter.update({
      where: { id: existing.id },
      data: { content: content.trim() },
      select: {
        id: true,
        candidateName: true,
        jobTitle: true,
        companyName: true,
        content: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return res.json({
      success: true,
      message: "Cover letter updated successfully.",
      coverLetter,
    });
  } catch (error) {
    console.error("Update cover letter error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update the cover letter.",
    });
  }
});

// DELETE /api/v1/cover-letters/:id
router.delete("/:id", async (req, res) => {
  try {
    const prisma = req.app.locals.prisma;
    const result = await prisma.coverLetter.deleteMany({
      where: { id: req.params.id, userId: req.auth.userId },
    });

    if (result.count === 0) {
      return res.status(404).json({
        success: false,
        message: "Cover letter not found.",
      });
    }

    return res.json({
      success: true,
      message: "Cover letter deleted successfully.",
    });
  } catch (error) {
    console.error("Delete cover letter error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to delete the cover letter.",
    });
  }
});

module.exports = router;
