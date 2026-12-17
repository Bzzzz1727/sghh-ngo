/**
 * Google Apps Script Web App for Shree Ganga Helping Hands Foundation (SGHHF)
 * Handles BOTH Volunteer Applications ("Volunteers" tab + Private Drive Uploads)
 * and Partnership Enquiries ("Partnerships" tab).
 *
 * Setup steps (using shreegangahelpinghand@gmail.com):
 * 1. Open Google Sheets and create a spreadsheet (e.g. "SGHHF Website Submissions").
 * 2. Create two sheet tabs:
 *    - Tab 1: "Volunteers"
 *      Headers: Submitted At | Full Name | Email Address | Phone Number | City | Preferred Area | Skills / Experience | Why Volunteer | Resume (Private Drive) | Portfolio / Work Samples (Private Drive) | Privacy Consent
 *    - Tab 2: "Partnerships"
 *      Headers: Submitted At | Organisation / Individual Name | Contact Person | Email Address | Phone Number | Organisation Type | Proposed Collaboration | Message | Privacy Consent
 * 3. Open Extensions -> Apps Script, paste this file, and set SCRIPT_SECRET if desired.
 * 4. Click Deploy -> New deployment -> Web app:
 *    - Execute as: Me (shreegangahelpinghand@gmail.com)
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into `.env.local` as GOOGLE_APPS_SCRIPT_WEBHOOK_URL.
 */

var OFFICIAL_EMAIL = "shreegangahelpinghand@gmail.com";
var SCRIPT_SECRET = ""; // Optional: match VOLUNTEER_WEBHOOK_SECRET in .env.local
var DRIVE_FOLDER_NAME = "SGHHF Volunteer Uploads (Private)";

function getOrCreatePrivateUploadFolder() {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  var folder = folders.hasNext()
    ? folders.next()
    : DriveApp.createFolder(DRIVE_FOLDER_NAME);
  // Keep uploaded files strictly private to authorised Google account only.
  folder.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return folder;
}

function savePrivateUpload(filePayload, prefix) {
  if (!filePayload || !filePayload.base64 || !filePayload.name) {
    return { label: "Not provided", blob: null };
  }
  var bytes = Utilities.base64Decode(filePayload.base64);
  var blob = Utilities.newBlob(
    bytes,
    filePayload.mimeType || "application/octet-stream",
    prefix + "-" + filePayload.name
  );
  var folder = getOrCreatePrivateUploadFolder();
  var file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.PRIVATE, DriveApp.Permission.NONE);
  return {
    label: file.getName() + " (" + file.getUrl() + ")",
    blob: blob,
  };
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (SCRIPT_SECRET && data.secret !== SCRIPT_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized webhook secret." })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var isPartnership = data.submissionType === "partnership";

    if (isPartnership) {
      var partnerSheet = ss.getSheetByName("Partnerships") || ss.getSheets()[0];
      partnerSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.organisationOrIndividualName || "",
        data.contactPerson || "",
        data.email || "",
        data.phone || "",
        data.organisationType || "",
        data.proposedCollaboration || "",
        data.message || "",
        data.consent || "Yes"
      ]);

      MailApp.sendEmail({
        to: OFFICIAL_EMAIL,
        replyTo: data.email || OFFICIAL_EMAIL,
        subject: "New Partnership Enquiry: " + (data.organisationOrIndividualName || "Partner") + " (" + (data.proposedCollaboration || "") + ")",
        body: [
          "A new partnership enquiry has been submitted on the Shree Ganga Helping Hands Foundation website.",
          "",
          "Submitted At: " + (data.submittedAt || new Date().toISOString()),
          "Organisation / Individual Name: " + (data.organisationOrIndividualName || ""),
          "Contact Person: " + (data.contactPerson || ""),
          "Email Address: " + (data.email || ""),
          "Phone Number: " + (data.phone || ""),
          "Organisation Type: " + (data.organisationType || ""),
          "Proposed Collaboration: " + (data.proposedCollaboration || ""),
          "Message: " + (data.message || ""),
          "Privacy Consent: " + (data.consent || "Yes")
        ].join("\n")
      });
    } else {
      var safeTag = String(data.fullName || "applicant").replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 40);
      var resumeSaved = savePrivateUpload(data.resumeFile, "resume-" + safeTag);
      var portfolioSaved = savePrivateUpload(data.portfolioFile, "portfolio-" + safeTag);

      var emailAttachments = [];
      if (resumeSaved.blob) emailAttachments.push(resumeSaved.blob);
      if (portfolioSaved.blob) emailAttachments.push(portfolioSaved.blob);

      var volunteerSheet = ss.getSheetByName("Volunteers") || ss.getSheets()[0];
      volunteerSheet.appendRow([
        data.submittedAt || new Date().toISOString(),
        data.fullName || "",
        data.email || "",
        data.phone || "",
        data.city || "",
        data.preferredArea || "",
        data.skillsExperience || "",
        data.motivation || "",
        resumeSaved.label,
        portfolioSaved.label,
        data.consent || "Yes"
      ]);

      MailApp.sendEmail({
        to: OFFICIAL_EMAIL,
        replyTo: data.email || OFFICIAL_EMAIL,
        subject: "New Volunteer Application: " + (data.fullName || "Applicant") + " (" + (data.preferredArea || "") + ")",
        body: [
          "A new volunteer application has been submitted on the Shree Ganga Helping Hands Foundation website.",
          "",
          "Submitted At: " + (data.submittedAt || new Date().toISOString()),
          "Full Name: " + (data.fullName || ""),
          "Email Address: " + (data.email || ""),
          "Phone Number: " + (data.phone || ""),
          "City: " + (data.city || ""),
          "Preferred Area of Volunteering: " + (data.preferredArea || ""),
          "Skills or Experience: " + (data.skillsExperience || ""),
          "Why Would You Like to Volunteer?: " + (data.motivation || ""),
          "Resume (Private Drive): " + resumeSaved.label,
          "Portfolio / Work Samples (Private Drive): " + portfolioSaved.label,
          "Privacy Consent: " + (data.consent || "Yes")
        ].join("\n"),
        attachments: emailAttachments
      });
    }

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
