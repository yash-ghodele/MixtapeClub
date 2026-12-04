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
  <div style="background:#F9E8D6;padding:32px 16px;font-family:Arial,sans-serif;color:#15191A;">
    <div style="max-width:560px;margin:0 auto;background:#FFF7EE;border:2px solid #15191A;border-radius:6px;overflow:hidden;">
      <div style="padding:22px 28px;border-bottom:1px solid #15191A;text-align:left;">
        <strong style="font-size:16px;letter-spacing:0.06em;color:#15191A;">MIXTAPE CLUB</strong>
        <span style="display:block;font-size:11px;color:#5E564E;margin-top:4px;">PLAY IT. SING IT. FEEL IT.</span>
      </div>
      <div style="padding:28px;">
        <h1 style="margin:0 0 14px;font-size:22px;color:#15191A;">${title}</h1>
        ${bodyHtml}
      </div>
      <div style="padding:18px 28px;background:#F9E8D6;border-top:1px solid #15191A;font-size:11px;color:#5E564E;">
        MIXTAPE CLUB · Chhatrapati Sambhajinagar · @mixtapeclub.live<br/>
        <a href="${baseUrl}/unsubscribe" style="color:#635E94;">Manage preferences / Unsubscribe</a>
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
