import express from "express";
import cors from "cors";
import multer from "multer";
import nodemailer from "nodemailer";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3001;
const RECRUITMENT_EMAIL = process.env.RECRUITMENT_EMAIL || "alexandersgroupp@gmail.com";
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || "";
const DATA_DIR = path.join(__dirname, "data");
const UPLOADS_DIR = path.join(__dirname, "uploads");
const APPLICATIONS_FILE = path.join(DATA_DIR, "applications.json");

const COMMITTEE_NAMES = {
  "media-comm": "لجنة الإعلام",
  pr: "العلاقات العامة",
  programming: "لجنة البرمجة",
  "media-prod": "لجنة الميديا",
  events: "لجنة التنظيم",
  hr: "الموارد البشرية",
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 2 },
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    cb(null, allowed.includes(file.mimetype));
  },
});

const app = express();

app.use(cors());
app.use(express.json({ limit: "1mb" }));

async function ensureStorage() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(UPLOADS_DIR, { recursive: true });

  try {
    await fs.access(APPLICATIONS_FILE);
  } catch {
    await fs.writeFile(APPLICATIONS_FILE, "[]", "utf8");
  }
}

async function readApplications() {
  const raw = await fs.readFile(APPLICATIONS_FILE, "utf8");
  return JSON.parse(raw);
}

async function writeApplications(applications) {
  await fs.writeFile(APPLICATIONS_FILE, JSON.stringify(applications, null, 2), "utf8");
}

function getCommitteeName(slug) {
  return COMMITTEE_NAMES[slug] || slug;
}

function buildEmailHtml(application, id) {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin-bottom: 8px;">New Alexanders Recruitment Application</h2>
      <p style="margin-top: 0; color: #6b7280;">Application ID: ${id}</p>
      <table style="width: 100%; border-collapse: collapse;">
        ${[
          ["Full Name", application.fullName],
          ["Phone Number", application.phone],
          ["Email Address", application.email],
          ["University", application.university],
          ["Faculty / College", application.faculty],
          ["Academic Year", application.academicYear],
          ["City / Governorate", application.city],
          ["Date of Birth", application.dateOfBirth],
          ["Gender", application.gender],
          ["National ID Number", application.nationalId],
          ["Primary Committee", getCommitteeName(application.primaryCommittee)],
          ["Secondary Committee", getCommitteeName(application.secondaryCommittee)],
          ["Previous Activities", application.hasPreviousActivities || "Not provided"],
          ["Previous Activities Details", application.previousActivitiesDetails || "Not provided"],
          ["Motivation", application.motivation || "Not provided"],
        ]
          .map(
            ([label, value]) => `
              <tr>
                <td style="padding: 10px 12px; border: 1px solid #e5e7eb; font-weight: 700; width: 220px;">${label}</td>
                <td style="padding: 10px 12px; border: 1px solid #e5e7eb;">${value}</td>
              </tr>
            `,
          )
          .join("")}
      </table>
      <p style="margin-top: 20px;">National ID images are attached to this email.</p>
    </div>
  `;
}

async function sendApplicationEmail(application, files, applicationId) {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.warn("SMTP is not configured. Application saved locally, but email was not sent.");
    return { sent: false };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Alexanders Recruitment" <${process.env.SMTP_USER}>`,
    to: RECRUITMENT_EMAIL,
    replyTo: application.email,
    subject: `New Alexanders Recruitment Application - ${application.fullName}`,
    html: buildEmailHtml(application, applicationId),
    attachments: [
      {
        filename: `national-id-front-${applicationId}${path.extname(files.idFront.originalname)}`,
        content: files.idFront.buffer,
        contentType: files.idFront.mimetype,
      },
      {
        filename: `national-id-back-${applicationId}${path.extname(files.idBack.originalname)}`,
        content: files.idBack.buffer,
        contentType: files.idBack.mimetype,
      },
    ],
  });

  return { sent: true };
}

async function persistFiles(applicationId, files) {
  const applicationDir = path.join(UPLOADS_DIR, applicationId);
  await fs.mkdir(applicationDir, { recursive: true });

  const frontExt = path.extname(files.idFront.originalname) || ".jpg";
  const backExt = path.extname(files.idBack.originalname) || ".jpg";
  const frontPath = path.join(applicationDir, `id-front${frontExt}`);
  const backPath = path.join(applicationDir, `id-back${backExt}`);

  await fs.writeFile(frontPath, files.idFront.buffer);
  await fs.writeFile(backPath, files.idBack.buffer);

  return {
    idFrontPath: frontPath,
    idBackPath: backPath,
  };
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/recruitment/applications", async (req, res) => {
  if (!ADMIN_API_KEY || req.headers["x-admin-key"] !== ADMIN_API_KEY) {
    return res.status(401).json({ error: "Unauthorized." });
  }

  const applications = await readApplications();
  return res.json({ applications });
});

app.post(
  "/api/recruitment",
  upload.fields([
    { name: "idFront", maxCount: 1 },
    { name: "idBack", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const files = req.files;
      const idFront = files?.idFront?.[0];
      const idBack = files?.idBack?.[0];

      if (!idFront || !idBack) {
        return res.status(400).json({ error: "Both national ID images are required." });
      }

      const {
        fullName,
        phone,
        email,
        university,
        faculty,
        academicYear,
        city,
        dateOfBirth,
        gender,
        nationalId,
        primaryCommittee,
        secondaryCommittee,
        hasPreviousActivities,
        previousActivitiesDetails,
        motivation,
      } = req.body;

      const requiredFields = {
        fullName,
        phone,
        email,
        university,
        faculty,
        academicYear,
        city,
        dateOfBirth,
        gender,
        nationalId,
        primaryCommittee,
        secondaryCommittee,
      };

      for (const [key, value] of Object.entries(requiredFields)) {
        if (!value || !String(value).trim()) {
          return res.status(400).json({ error: `${key} is required.` });
        }
      }

      if (primaryCommittee === secondaryCommittee) {
        return res.status(400).json({
          error: "Secondary committee must be different from the primary committee.",
        });
      }

      const applicationId = randomUUID();
      const storedFiles = await persistFiles(applicationId, { idFront, idBack });

      const applicationRecord = {
        id: applicationId,
        fullName: String(fullName).trim(),
        phone: String(phone).trim(),
        email: String(email).trim(),
        university: String(university).trim(),
        faculty: String(faculty).trim(),
        academicYear: String(academicYear).trim(),
        city: String(city).trim(),
        dateOfBirth: String(dateOfBirth).trim(),
        gender: String(gender).trim(),
        nationalId: String(nationalId).trim(),
        primaryCommittee: String(primaryCommittee).trim(),
        secondaryCommittee: String(secondaryCommittee).trim(),
        hasPreviousActivities: hasPreviousActivities ? String(hasPreviousActivities).trim() : "",
        previousActivitiesDetails: previousActivitiesDetails
          ? String(previousActivitiesDetails).trim()
          : "",
        motivation: motivation ? String(motivation).trim() : "",
        files: {
          idFront: storedFiles.idFrontPath,
          idBack: storedFiles.idBackPath,
        },
        submittedAt: new Date().toISOString(),
      };

      const applications = await readApplications();
      applications.unshift(applicationRecord);
      await writeApplications(applications);

      const emailResult = await sendApplicationEmail(applicationRecord, { idFront, idBack }, applicationId);

      return res.status(201).json({
        success: true,
        applicationId,
        emailSent: emailResult.sent,
      });
    } catch (error) {
      console.error("Recruitment submission failed:", error);
      return res.status(500).json({
        error: "Unable to submit your application. Please try again.",
      });
    }
  },
);

await ensureStorage();

app.listen(PORT, () => {
  console.log(`Recruitment API running on http://localhost:${PORT}`);
});
