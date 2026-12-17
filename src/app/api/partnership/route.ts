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

const ALLOWED_ORG_TYPES = [
  "NGOs and charitable organisations",
  "Schools and educational institutions",
  "Colleges and universities",
  "Companies and corporate organisations",
  "Community groups and individuals",
] as const;

const ALLOWED_COLLABORATIONS = [
  "Community Initiatives",
  "Educational Support",
  "Awareness Campaigns",
  "Social Welfare Activities",
  "Other Collaboration",
] as const;

type AllowedOrgType = (typeof ALLOWED_ORG_TYPES)[number];
type AllowedCollaboration = (typeof ALLOWED_COLLABORATIONS)[number];

interface PartnershipPayload {
  organisationOrIndividualName: string;
  contactPerson: string;
  email: string;
  phone: string;
  organisationType: AllowedOrgType;
  proposedCollaboration: AllowedCollaboration;
  message: string;
}

function validatePayload(raw: unknown): {
  data?: PartnershipPayload;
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

  const organisationOrIndividualName =
    typeof body.organisationOrIndividualName === "string"
      ? body.organisationOrIndividualName.trim()
      : "";
  if (
    organisationOrIndividualName.length < 2 ||
    organisationOrIndividualName.length > 160
  ) {
    fieldErrors.organisationOrIndividualName =
      "Please enter the organisation or individual name.";
  }

  const contactPerson =
    typeof body.contactPerson === "string" ? body.contactPerson.trim() : "";
  if (contactPerson.length < 2 || contactPerson.length > 120) {
    fieldErrors.contactPerson = "Please enter the contact person's name.";
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!isValidEmail(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  if (!isValidPhone(phone)) {
    fieldErrors.phone = "Please enter a valid phone number.";
  }

  const organisationType =
    typeof body.organisationType === "string"
      ? body.organisationType.trim()
      : "";
  if (!ALLOWED_ORG_TYPES.includes(organisationType as AllowedOrgType)) {
    fieldErrors.organisationType = "Please select an organisation type.";
  }

  const proposedCollaboration =
    typeof body.proposedCollaboration === "string"
      ? body.proposedCollaboration.trim()
      : "";
  if (
    !ALLOWED_COLLABORATIONS.includes(
      proposedCollaboration as AllowedCollaboration
    )
  ) {
    fieldErrors.proposedCollaboration =
      "Please select the proposed area of collaboration.";
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length < 10 || message.length > 2500) {
    fieldErrors.message =
      "Please include a short message describing your proposed collaboration (at least 10 characters).";
  }

  if (body.consent !== true) {
    fieldErrors.consent =
      "Please confirm consent so your partnership enquiry can be reviewed.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      error: "Please review the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    data: {
      organisationOrIndividualName,
      contactPerson,
      email,
      phone,
      organisationType: organisationType as AllowedOrgType,
      proposedCollaboration: proposedCollaboration as AllowedCollaboration,
      message,
    },
  };
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited("partnership", clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries were sent from this connection. Please wait a few minutes and try again.",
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

  const { appsScriptUrl, hasServiceAccount } = getBackendConfigStatus(
    "GOOGLE_PARTNERSHIP_APPS_SCRIPT_WEBHOOK_URL"
  );
  if (!appsScriptUrl && !hasServiceAccount) {
    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        error: `Online enquiry storage is awaiting Google Sheets & email authorisation. Please email your partnership enquiry directly to ${OFFICIAL_NOTIFICATION_EMAIL}.`,
      },
      { status: 503 }
    );
  }

  const submittedAtIso = new Date().toISOString();
  const payload = validated.data;

  try {
    if (appsScriptUrl) {
      await postToAppsScriptWebhook(appsScriptUrl, {
        submissionType: "partnership",
        submittedAt: submittedAtIso,
        organisationOrIndividualName: sanitizeSheetCell(
          payload.organisationOrIndividualName
        ),
        contactPerson: sanitizeSheetCell(payload.contactPerson),
        email: sanitizeSheetCell(payload.email),
        phone: sanitizeSheetCell(payload.phone),
        organisationType: payload.organisationType,
        proposedCollaboration: payload.proposedCollaboration,
        message: sanitizeSheetCell(payload.message),
        consent: "Yes",
      });
    } else {
      await appendSheetRowAndSendResendEmail({
        range:
          process.env.GOOGLE_PARTNERSHIP_SHEETS_RANGE || "Partnerships!A:I",
        rowValues: [
          submittedAtIso,
          payload.organisationOrIndividualName,
          payload.contactPerson,
          payload.email,
          payload.phone,
          payload.organisationType,
          payload.proposedCollaboration,
          payload.message,
          "Yes",
        ],
        replyTo: payload.email,
        emailSubject: `New Partnership Enquiry: ${payload.organisationOrIndividualName} (${payload.proposedCollaboration})`,
        emailText: [
          "New partnership enquiry received for Shree Ganga Helping Hands Foundation.",
          "",
          `Submitted At: ${submittedAtIso}`,
          `Organisation / Individual Name: ${payload.organisationOrIndividualName}`,
          `Contact Person: ${payload.contactPerson}`,
          `Email Address: ${payload.email}`,
          `Phone Number: ${payload.phone}`,
          `Organisation Type: ${payload.organisationType}`,
          `Proposed Collaboration: ${payload.proposedCollaboration}`,
          `Message: ${payload.message}`,
          "Privacy Consent: Confirmed",
        ].join("\n"),
      });
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Your partnership enquiry has been saved and our team has been notified.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Partnership submission error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: `We could not save your partnership enquiry right now. Please try again shortly or write to ${OFFICIAL_NOTIFICATION_EMAIL}.`,
      },
      { status: 502 }
    );
  }
}
