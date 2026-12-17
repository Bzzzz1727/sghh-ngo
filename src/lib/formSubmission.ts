import crypto from "node:crypto";

export const OFFICIAL_NOTIFICATION_EMAIL = "shreegangahelpinghand@gmail.com";

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLogs = new Map<string, Map<string, number[]>>();

/** Simple per-instance sliding-window rate limiter keyed by bucket + IP. */
export function isRateLimited(bucket: string, ip: string): boolean {
  const now = Date.now();
  let bucketMap = rateLogs.get(bucket);
  if (!bucketMap) {
    bucketMap = new Map();
    rateLogs.set(bucket, bucketMap);
  }
  const timestamps = (bucketMap.get(ip) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    bucketMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  bucketMap.set(ip, timestamps);
  return false;
}

/** Prevent spreadsheet formula injection on cells starting with =, +, -, @. */
export function sanitizeSheetCell(value: string): string {
  const trimmed = value.trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return `'${trimmed}`;
  }
  return trimmed;
}

/** Verify basic honeypot and human dwell time (>= 2s) anti-spam signals. */
export function checkAntiSpam(body: Record<string, unknown>): string | null {
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return "Submission rejected by spam filter.";
  }
  if (
    typeof body.formLoadedAt === "number" &&
    Number.isFinite(body.formLoadedAt) &&
    Date.now() - body.formLoadedAt < 2000
  ) {
    return "Please take a moment to complete the form before submitting.";
  }
  return null;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function isValidPhone(phone: string): boolean {
  const digitsOnly = phone.replace(/\D/g, "");
  return (
    /^[+\d\s()-]{7,20}$/.test(phone) &&
    digitsOnly.length >= 7 &&
    digitsOnly.length <= 15
  );
}

/** Forward payload to Google Apps Script Web App (Sheets + Gmail notification). */
export async function postToAppsScriptWebhook(
  webhookUrl: string,
  payload: Record<string, unknown>
): Promise<void> {
  const res = await fetch(webhookUrl, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.VOLUNTEER_WEBHOOK_SECRET || undefined,
      notificationEmail: OFFICIAL_NOTIFICATION_EMAIL,
      ...payload,
    }),
  });

  const text = await res.text();
  let parsed: { ok?: boolean; error?: string } | null = null;
  try {
    parsed = JSON.parse(text) as { ok?: boolean; error?: string };
  } catch {
    parsed = null;
  }

  if (!res.ok || !parsed?.ok) {
    throw new Error(
      parsed?.error || `Apps Script webhook failed with status ${res.status}.`
    );
  }
}

async function getGoogleServiceAccountToken(
  clientEmail: string,
  privateKeyRaw: string
): Promise<string> {
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n");
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(
    JSON.stringify({ alg: "RS256", typ: "JWT" })
  ).toString("base64url");
  const claimSet = Buffer.from(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  ).toString("base64url");

  const unsignedJwt = `${header}.${claimSet}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsignedJwt);
  const signature = signer.sign(privateKey, "base64url");

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${unsignedJwt}.${signature}`,
    }),
  });

  const tokenData = (await tokenRes.json()) as {
    access_token?: string;
    error_description?: string;
  };
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(
      tokenData.error_description || "Failed to obtain Google OAuth access token."
    );
  }
  return tokenData.access_token;
}

/** Direct Google Sheets API v4 append + Resend email notification. */
export async function appendSheetRowAndSendResendEmail(params: {
  range: string;
  rowValues: string[];
  replyTo: string;
  emailSubject: string;
  emailText: string;
}): Promise<void> {
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  const resendApiKey = process.env.RESEND_API_KEY;

  if (!spreadsheetId || !clientEmail || !privateKey) {
    throw new Error("Google Sheets service account credentials are incomplete.");
  }
  if (!resendApiKey) {
    throw new Error(
      "RESEND_API_KEY is required when using direct Google Sheets API so official email notifications can be delivered."
    );
  }

  const accessToken = await getGoogleServiceAccountToken(clientEmail, privateKey);
  const encodedRange = encodeURIComponent(params.range);

  const appendRes = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodedRange}:append?valueInputOption=USER_ENTERED`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        values: [params.rowValues.map(sanitizeSheetCell)],
      }),
    }
  );

  if (!appendRes.ok) {
    const errText = await appendRes.text();
    throw new Error(`Google Sheets append failed: ${errText}`);
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    "SGHHF Foundation Desk <onboarding@resend.dev>";

  const emailRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [OFFICIAL_NOTIFICATION_EMAIL],
      reply_to: params.replyTo,
      subject: params.emailSubject,
      text: params.emailText,
    }),
  });

  if (!emailRes.ok) {
    const errText = await emailRes.text();
    throw new Error(`Email notification failed: ${errText}`);
  }
}

export function getBackendConfigStatus(specificWebhookEnv?: string): {
  appsScriptUrl?: string;
  hasServiceAccount: boolean;
} {
  const appsScriptUrl =
    (specificWebhookEnv ? process.env[specificWebhookEnv] : undefined) ||
    process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;
  const hasServiceAccount = Boolean(
    process.env.GOOGLE_SHEETS_SPREADSHEET_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY
  );
  return { appsScriptUrl, hasServiceAccount };
}
