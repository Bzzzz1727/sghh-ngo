import { NextRequest, NextResponse } from "next/server";
import {
  OFFICIAL_NOTIFICATION_EMAIL,
  appendSheetRowAndSendResendEmail,
  checkAntiSpam,
  getBackendConfigStatus,
  isRateLimited,
  isValidEmail,
  isValidPhone,
  postToAppsScriptWebhook,
  sanitizeSheetCell,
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
}

function validatePayload(raw: unknown): {
  data?: VolunteerPayload;
  error?: string;
  fieldErrors?: Record<string, string>;
} {
  if (!raw || typeof raw !== "object") {
    return { error: "Invalid request payload." };
  }

  const body = raw as Record<string, unknown>;
  const spamError = checkAntiSpam(body);
  if (spamError) return { error: spamError };

  const fieldErrors: Record<string, string> = {};

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = "Please enter your full name (2–120 characters).";
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  if (!isValidPhone(phone)) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }

  const city = typeof body.city === "string" ? body.city.trim() : "";
  if (city.length < 2 || city.length > 100) {
    fieldErrors.city = "Please enter your city.";
  }

  const preferredArea =
    typeof body.preferredArea === "string" ? body.preferredArea.trim() : "";
  if (!ALLOWED_AREAS.includes(preferredArea as AllowedArea)) {
    fieldErrors.preferredArea = "Please select one of the four volunteer areas.";
  }

  const skillsExperience =
    typeof body.skillsExperience === "string" ? body.skillsExperience.trim() : "";
  if (skillsExperience.length < 5 || skillsExperience.length > 1500) {
    fieldErrors.skillsExperience =
      "Please share your skills or experience (at least 5 characters).";
  }

  const motivation =
    typeof body.motivation === "string" ? body.motivation.trim() : "";
  if (motivation.length < 10 || motivation.length > 2000) {
    fieldErrors.motivation =
      "Please tell us why you would like to volunteer (at least 10 characters).";
  }

  if (body.consent !== true) {
    fieldErrors.consent =
      "Please confirm consent so your application can be reviewed.";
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

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validated = validatePayload(rawBody);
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
        consent: "Yes",
      });
    } else {
      await appendSheetRowAndSendResendEmail({
        range: process.env.GOOGLE_SHEETS_RANGE || "Volunteers!A:I",
        rowValues: [
          submittedAtIso,
          payload.fullName,
          payload.email,
          payload.phone,
          payload.city,
          payload.preferredArea,
          payload.skillsExperience,
          payload.motivation,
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
          "Privacy Consent: Confirmed",
        ].join("\n"),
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
