export const RESUME_MAX_BYTES = 2 * 1024 * 1024; // 2 MB
export const PORTFOLIO_MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export const RESUME_ACCEPT = ".pdf,application/pdf";
export const PORTFOLIO_ACCEPT =
  ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

export type UploadKind = "resume" | "portfolio";

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getExtension(filename: string): string {
  const idx = filename.lastIndexOf(".");
  return idx >= 0 ? filename.slice(idx).toLowerCase() : "";
}

/** Client-side format and size validation matching /api/volunteer rules. */
export function validateClientUploadFile(
  file: File,
  kind: UploadKind,
  isHi: boolean
): string | null {
  if (file.size <= 0) {
    return isHi
      ? "चयनित फ़ाइल खाली है। कृपया एक मान्य फ़ाइल चुनें।"
      : "The selected file is empty. Please choose a valid file.";
  }

  const ext = getExtension(file.name);
  const mime = file.type.toLowerCase();

  if (kind === "resume") {
    const validType =
      ext === ".pdf" && (mime === "" || mime === "application/pdf");
    if (!validType) {
      return isHi
        ? "रिज्यूमे केवल PDF (.pdf) प्रारूप में होना चाहिए।"
        : "Resume must be uploaded as a PDF (.pdf) file.";
    }
    if (file.size > RESUME_MAX_BYTES) {
      return isHi
        ? "रिज्यूमे फ़ाइल का आकार अधिकतम 2 MB होना चाहिए।"
        : "Resume file size must be 2 MB or smaller.";
    }
    return null;
  }

  const allowedExt = [".pdf", ".jpg", ".jpeg", ".png"].includes(ext);
  const allowedMime =
    mime === "" ||
    mime === "application/pdf" ||
    mime === "image/jpeg" ||
    mime === "image/png";
  if (!allowedExt || !allowedMime) {
    return isHi
      ? "पोर्टफोलियो या कार्य-नमूने केवल PDF, JPG या PNG प्रारूप में होने चाहिए।"
      : "Portfolio / work samples must be PDF, JPG, or PNG files.";
  }

  if (file.size > PORTFOLIO_MAX_BYTES) {
    return isHi
      ? "पोर्टफोलियो फ़ाइल का आकार अधिकतम 5 MB होना चाहिए।"
      : "Portfolio / work sample file size must be 5 MB or smaller.";
  }

  return null;
}
