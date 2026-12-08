import { Resend } from "resend";

export interface EnquiryEmailPayload {
  id: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  serviceCategory: string;
  budget: string;
  projectTimeline: string;
  projectDescription: string;
  submittedAt: string;
}

export interface EmailDeliveryResult {
  consultantSent: boolean;
  clientAcknowledgementSent: boolean;
  configured: boolean;
  error?: string;
}

export function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
      process.env.RESEND_FROM_EMAIL?.trim() &&
      process.env.CONSULTANT_NOTIFICATION_EMAIL?.trim()
  );
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/**
 * Sends real email notifications via Resend.
 * Never simulates email delivery if credentials are missing.
 */
export async function sendEnquiryEmails(
  payload: EnquiryEmailPayload
): Promise<EmailDeliveryResult> {
  if (!isResendConfigured()) {
    return {
      consultantSent: false,
      clientAcknowledgementSent: false,
      configured: false,
      error: "Resend email credentials are not configured.",
    };
  }

  const resend = new Resend(process.env.RESEND_API_KEY!.trim());
  const fromEmail = process.env.RESEND_FROM_EMAIL!.trim();
  const consultantEmail = process.env.CONSULTANT_NOTIFICATION_EMAIL!.trim();
  const shouldAckClient =
    process.env.SEND_CLIENT_ACKNOWLEDGEMENT?.toLowerCase() === "true";

  const formattedDate = new Date(payload.submittedAt).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  const consultantHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 620px; margin: 0 auto; color: #111318;">
      <div style="background: #0B0D12; color: #FFFFFF; padding: 20px 24px; border-radius: 14px 14px 0 0;">
        <p style="margin: 0; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #FF6A1A;">CodeSwift Lead Notification</p>
        <h1 style="margin: 6px 0 0; font-size: 20px;">New Project Enquiry — CodeSwift</h1>
      </div>
      <div style="border: 1px solid #E5E7EB; border-top: none; padding: 24px; border-radius: 0 0 14px 14px; background: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #6B7280; width: 150px;">Client Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(payload.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Business</td><td style="padding: 8px 0;">${escapeHtml(payload.businessName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Email</td><td style="padding: 8px 0;"><a href="mailto:${escapeHtml(payload.email)}">${escapeHtml(payload.email)}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Phone</td><td style="padding: 8px 0;">${escapeHtml(payload.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Service Requested</td><td style="padding: 8px 0; font-weight: 600; color: #FF6A1A;">${escapeHtml(payload.serviceCategory)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Budget</td><td style="padding: 8px 0;">${escapeHtml(payload.budget)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Timeline</td><td style="padding: 8px 0;">${escapeHtml(payload.projectTimeline)}</td></tr>
          <tr><td style="padding: 8px 0; color: #6B7280;">Date Submitted</td><td style="padding: 8px 0;">${escapeHtml(formattedDate)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 16px; background: #FAF8F5; border-radius: 10px; border: 1px solid #F1ECE6;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 700; text-transform: uppercase; color: #6B7280;">Project Description</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(payload.projectDescription)}</p>
        </div>
        <p style="margin-top: 16px; font-size: 12px; color: #6B7280;">Enquiry ID: ${escapeHtml(payload.id)}</p>
      </div>
    </div>
  `;

  let consultantSent = false;
  let clientAcknowledgementSent = false;
  let lastError: string | undefined;

  try {
    const res = await resend.emails.send({
      from: fromEmail,
      to: consultantEmail,
      replyTo: payload.email,
      subject: "New Project Enquiry — CodeSwift",
      html: consultantHtml,
    });
    if (res.error) {
      lastError = res.error.message;
    } else {
      consultantSent = true;
    }
  } catch (err) {
    lastError = err instanceof Error ? err.message : "Failed to send consultant email.";
  }

  if (shouldAckClient) {
    try {
      const ackRes = await resend.emails.send({
        from: fromEmail,
        to: payload.email,
        subject: "We received your project enquiry — CodeSwift",
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 580px; margin: 0 auto; color: #111318;">
            <h2 style="margin-bottom: 12px;">Thank you for reaching out, ${escapeHtml(payload.fullName)}.</h2>
            <p style="font-size: 14px; line-height: 1.6; color: #4B5563;">
              We have received your enquiry regarding <strong>${escapeHtml(payload.serviceCategory)}</strong>.
              Your details are reviewed directly by the independent consultant at CodeSwift, and you can expect a personal response within 24 hours.
            </p>
            <p style="font-size: 12px; color: #6B7280; margin-top: 20px;">
              Reference ID: ${escapeHtml(payload.id)}<br/>
              CodeSwift — Technology &amp; Intelligence
            </p>
          </div>
        `,
      });
      if (!ackRes.error) {
        clientAcknowledgementSent = true;
      }
    } catch {
      // Do not block primary enquiry response if optional client acknowledgement fails
    }
  }

  return {
    consultantSent,
    clientAcknowledgementSent,
    configured: true,
    error: lastError,
  };
}
