import { NextRequest, NextResponse } from "next/server";
import {
  OFFICIAL_NOTIFICATION_EMAIL,
  type EmailAttachment,
  type ValidatedVolunteerUpload,
  appendSheetRowAndSendResendEmail,
  checkAntiSpam,
  getBackendConfigStatus,
  isRateLimited,
  isValidEmail,
  isValidPhone,
  postToAppsScriptWebhook,
  sanitizeSheetCell,
  saveVolunteerFilePrivately,
  validateUploadedFileBuffer,
} from "@/lib/formSubmission";

const ALLOWED_AREAS = [
  "Community Outreach",
  "Education & Mentorship",
  "Events & Campaigns",
  "Creative & Digital Support",
] as const;

type AllowedArea = (typeof ALLOWED_AREAS)[number];

interface VolunteerPayload {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  preferredArea: AllowedArea;
  skillsExperience: string;
  motivation: string;
  resumeFile?: ValidatedVolunteerUpload;
  portfolioFile?: ValidatedVolunteerUpload;
}

async function validatePayload(
  raw: Record<string, unknown>,
  files: { resume?: File | null; portfolio?: File | null }
): Promise<{
  data?: VolunteerPayload;
  error?: string;
  fieldErrors?: Record<string, string>;
}> {
  const spamError = checkAntiSpam(raw);
  if (spamError) return { error: spamError };

  const fieldErrors: Record<string, string> = {};

  const fullName = typeof raw.fullName === "string" ? raw.fullName.trim() : "";
  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (2–120 characters).";
  }

  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phone = typeof raw.phone === "string" ? raw.phone.trim() : "";
  if (!isValidPhone(phone)) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }

  const city = typeof raw.city === "string" ? raw.city.trim() : "";
  if (city.length < 2 || city.length > 100) {
    fieldErrors.city = "Please enter your city.";
  }

  const preferredArea =
    typeof raw.preferredArea === "string" ? raw.preferredArea.trim() : "";
  if (!ALLOWED_AREAS.includes(preferredArea as AllowedArea)) {
    fieldErrors.preferredArea = "Please select one of the four volunteer areas.";
  }

  const skillsExperience =
    typeof raw.skillsExperience === "string" ? raw.skillsExperience.trim() : "";
  if (skillsExperience.length < 5 || skillsExperience.length > 1500) {
    fieldErrors.skillsExperience =
      "Please share your skills or experience (at least 5 characters).";
  }

  const motivation =
    typeof raw.motivation === "string" ? raw.motivation.trim() : "";
  if (motivation.length < 10 || motivation.length > 2000) {
    fieldErrors.motivation =
      "Please tell us why you would like to volunteer (at least 10 characters).";
  }

  if (raw.consent !== true) {
    fieldErrors.consent =
      "Please confirm consent so your application can be reviewed.";
  }

  let resumeFile: ValidatedVolunteerUpload | undefined;
  if (files.resume && files.resume.size > 0) {
    const res = await validateUploadedFileBuffer(files.resume, "resume");
    if (res.error) {
      fieldErrors.resume = res.error;
    } else {
      resumeFile = res.file;
    }
  } else if (files.resume && files.resume.name) {
    fieldErrors.resume = "Uploaded resume file is empty.";
  }

  let portfolioFile: ValidatedVolunteerUpload | undefined;
  if (files.portfolio && files.portfolio.size > 0) {
    const res = await validateUploadedFileBuffer(files.portfolio, "portfolio");
    if (res.error) {
      fieldErrors.portfolio = res.error;
    } else {
      portfolioFile = res.file;
    }
  } else if (files.portfolio && files.portfolio.name) {
    fieldErrors.portfolio = "Uploaded portfolio file is empty.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    data: {
      fullName,
      email,
      phone,
      city,
      preferredArea: preferredArea as AllowedArea,
      skillsExperience,
      motivation,
      resumeFile,
      portfolioFile,
    },
  };
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited("volunteer", clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many applications were sent from this connection. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  let rawRecord: Record<string, unknown> = {};
  let resumeInput: File | null = null;
  let portfolioInput: File | null = null;

  if (contentType.includes("multipart/form-data")) {
    try {
      const formData = await request.formData();
      const loadedAtRaw = formData.get("formLoadedAt");
      const loadedAtNum =
        typeof loadedAtRaw === "string" && loadedAtRaw.trim() !== ""
          ? Number(loadedAtRaw)
          : undefined;

      rawRecord = {
        fullName: formData.get("fullName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        city: formData.get("city"),
        preferredArea: formData.get("preferredArea"),
        skillsExperience: formData.get("skillsExperience"),
        motivation: formData.get("motivation"),
        consent: formData.get("consent") === "true",
        website: formData.get("website") || "",
        formLoadedAt: loadedAtNum,
      };

      const maybeResume = formData.get("resume");
      if (maybeResume instanceof File && (maybeResume.size > 0 || maybeResume.name)) {
        resumeInput = maybeResume;
      }

      const maybePortfolio = formData.get("portfolio");
      if (
        maybePortfolio instanceof File &&
        (maybePortfolio.size > 0 || maybePortfolio.name)
      ) {
        portfolioInput = maybePortfolio;
      }
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid multipart form submission." },
        { status: 400 }
      );
    }
  } else {
    let rawBody: unknown;
    try {
      rawBody = await request.json();
    } catch {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }
    if (!rawBody || typeof rawBody !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }
    rawRecord = rawBody as Record<string, unknown>;
  }

  const validated = await validatePayload(rawRecord, {
    resume: resumeInput,
    portfolio: portfolioInput,
  });

  if (!validated.data) {
    return NextResponse.json(
      {
        ok: false,
        error: validated.error,
        fieldErrors: validated.fieldErrors,
      },
      { status: 400 }
    );
  }

  const { appsScriptUrl, hasServiceAccount } = getBackendConfigStatus();
  if (!appsScriptUrl && !hasServiceAccount) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        error: `Online form storage is awaiting Google Sheets & email authorisation. Please email your volunteer details directly to ${OFFICIAL_NOTIFICATION_EMAIL}.`,
      },
      { status: 503 }
    );
  }

  const submittedAtIso = new Date().toISOString();
  const payload = validated.data;

  try {
    if (appsScriptUrl) {
      await postToAppsScriptWebhook(appsScriptUrl, {
        submissionType: "volunteer",
        submittedAt: submittedAtIso,
        fullName: sanitizeSheetCell(payload.fullName),
        email: sanitizeSheetCell(payload.email),
        phone: sanitizeSheetCell(payload.phone),
        city: sanitizeSheetCell(payload.city),
        preferredArea: payload.preferredArea,
        skillsExperience: sanitizeSheetCell(payload.skillsExperience),
        motivation: sanitizeSheetCell(payload.motivation),
        resumeFile: payload.resumeFile
          ? {
              name: payload.resumeFile.safeName,
              mimeType: payload.resumeFile.mimeType,
              base64: payload.resumeFile.base64,
            }
          : null,
        portfolioFile: payload.portfolioFile
          ? {
              name: payload.portfolioFile.safeName,
              mimeType: payload.portfolioFile.mimeType,
              base64: payload.portfolioFile.base64,
            }
          : null,
        consent: "Yes",
      });
    } else {
      const attachments: EmailAttachment[] = [];
      let resumeSummary = "Not provided";
      let portfolioSummary = "Not provided";

      if (payload.resumeFile) {
        const storedResume = await saveVolunteerFilePrivately(
          "resume",
          payload.resumeFile.safeName,
          payload.resumeFile.buffer
        );
        resumeSummary = `Private store (${storedResume})`;
        attachments.push({
          filename: payload.resumeFile.safeName,
          content: payload.resumeFile.base64,
        });
      }

      if (payload.portfolioFile) {
        const storedPortfolio = await saveVolunteerFilePrivately(
          "portfolio",
          payload.portfolioFile.safeName,
          payload.portfolioFile.buffer
        );
        portfolioSummary = `Private store (${storedPortfolio})`;
        attachments.push({
          filename: payload.portfolioFile.safeName,
          content: payload.portfolioFile.base64,
        });
      }

      await appendSheetRowAndSendResendEmail({
        range: process.env.GOOGLE_SHEETS_RANGE || "Volunteers!A:K",
        rowValues: [
          submittedAtIso,
          payload.fullName,
          payload.email,
          payload.phone,
          payload.city,
          payload.preferredArea,
          payload.skillsExperience,
          payload.motivation,
          resumeSummary,
          portfolioSummary,
          "Yes",
        ],
        replyTo: payload.email,
        emailSubject: `New Volunteer Application: ${payload.fullName} (${payload.preferredArea})`,
        emailText: [
          "New volunteer application received for Shree Ganga Helping Hands Foundation.",
          "",
          `Submitted At: ${submittedAtIso}`,
          `Full Name: ${payload.fullName}`,
          `Email Address: ${payload.email}`,
          `Phone Number: ${payload.phone}`,
          `City: ${payload.city}`,
          `Preferred Area: ${payload.preferredArea}`,
          `Skills / Experience: ${payload.skillsExperience}`,
          `Why Volunteer: ${payload.motivation}`,
          `Resume Upload: ${resumeSummary}`,
          `Portfolio / Work Samples: ${portfolioSummary}`,
          "Privacy Consent: Confirmed",
        ].join("\n"),
        attachments,
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your volunteer application has been saved and our team has been notified.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Volunteer submission error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not save your application right now. Please try again shortly or write to ${OFFICIAL_NOTIFICATION_EMAIL}.`,
      },
      { status: 502 }
    );
  }
}
