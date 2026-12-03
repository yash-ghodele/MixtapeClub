import { Resend } from "resend";

function getResendClient(): Resend | null {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function getFromAddress(): string {
  return process.env.EMAIL_FROM_ADDRESS || "MIXTAPE CLUB <onboarding@resend.dev>";
}

function getBaseUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}

function wrapEmailLayout(title: string, bodyHtml: string): string {
  const baseUrl = getBaseUrl();
  return `
  <div style="background:#f7f4ee;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#15191A;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e5e0d5;border-radius:4px;overflow:hidden;">
      <div style="padding:24px 28px;border-bottom:1px solid #ece7dc;text-align:left;">
        <strong style="font-size:16px;letter-spacing:0.06em;color:#15191A;">MIXTAPE CLUB®</strong>
        <span style="display:block;font-size:11px;color:#777777;margin-top:4px;">PLAY IT. SING IT. FEEL IT.</span>
      </div>
      <div style="padding:28px;">
        <h1 style="margin:0 0 14px;font-size:22px;color:#111111;">${title}</h1>
        ${bodyHtml}
      </div>
      <div style="padding:18px 28px;background:#f7f4ee;border-top:1px solid #ece7dc;font-size:11px;color:#666666;">
        MIXTAPE CLUB® · Chhatrapati Sambhajinagar · @mixtapeclub.live<br/>
        <a href="${baseUrl}/unsubscribe" style="color:#F15B36;">Manage preferences / Unsubscribe</a>
      </div>
    </div>
  </div>`;
}

export async function sendTransactionalEmail(params: {
  to: string;
  subject: string;
  heading: string;
  bodyHtml: string;
}) {
  const client = getResendClient();
  if (!client) {
    console.info(`[Resend skipped - no RESEND_API_KEY] To: ${params.to} | ${params.subject}`);
    return { skipped: true };
  }

  const baseUrl = getBaseUrl();
  return client.emails.send({
    from: getFromAddress(),
    to: params.to,
    subject: params.subject,
    html: wrapEmailLayout(params.heading, params.bodyHtml),
    headers: {
      "List-Unsubscribe": `<${baseUrl}/unsubscribe>`,
    },
  });
}
