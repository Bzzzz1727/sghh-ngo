/**
 * Google Apps Script Web App for Shree Ganga Helping Hands Foundation (SGHHF)
 * Handles BOTH Volunteer Applications ("Volunteers" tab) and Partnership Enquiries ("Partnerships" tab).
 *
 * Setup steps (using shreegangahelpinghand@gmail.com):
 * 1. Open Google Sheets and create a spreadsheet (e.g. "SGHHF Website Submissions").
 * 2. Create two sheet tabs:
 *    - Tab 1: "Volunteers"
 *      Headers: Submitted At | Full Name | Email Address | Phone Number | City | Preferred Area | Skills / Experience | Why Volunteer | Privacy Consent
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
          "Privacy Consent: " + (data.consent || "Yes")
        ].join("\n")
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
