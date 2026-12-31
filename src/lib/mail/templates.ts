import "server-only";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Built = { subject: string; html: string; text: string };

type Layout = {
  subject: string;
  heading: string;
  paragraphs: string[];
  button?: { label: string; url: string };
  footnote?: string;
};

function layout({ subject, heading, paragraphs, button, footnote }: Layout): Built {
  const body = paragraphs
    .map((p) => `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:#1e1028;">${p}</p>`)
    .join("");

  const btn = button
    ? `<p style="margin:28px 0;"><a href="${esc(button.url)}" style="background:#e7b92c;color:#1f0833;text-decoration:none;font-weight:800;text-transform:uppercase;letter-spacing:.08em;font-size:13px;padding:15px 28px;display:inline-block;">${esc(button.label)}</a></p>
       <p style="margin:0 0 16px;font-size:13px;color:#6b5a78;word-break:break-all;">Or paste this link into your browser:<br>${esc(button.url)}</p>`
    : "";

  const html = `<!doctype html><html><body style="margin:0;background:#f7f1e5;font-family:Montserrat,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 12px;"><tr><td align="center">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border:2px solid #2e0f47;">
      <tr><td style="background:#2e0f47;padding:22px 28px;border-bottom:4px solid #e7b92c;">
        <span style="color:#ffffff;font-weight:800;font-size:20px;text-transform:uppercase;letter-spacing:-.01em;">AskBeulah</span>
        <span style="color:#e7b92c;font-weight:700;font-size:10px;letter-spacing:.5em;text-transform:uppercase;margin-left:8px;">Realty</span>
      </td></tr>
      <tr><td style="padding:32px 28px 28px;">
        <h1 style="margin:0 0 20px;font-size:24px;line-height:1.2;color:#3e1459;text-transform:uppercase;">${esc(heading)}</h1>
        ${body}${btn}
        ${footnote ? `<p style="margin:24px 0 0;font-size:13px;color:#6b5a78;">${footnote}</p>` : ""}
      </td></tr>
      <tr><td style="padding:18px 28px;background:#f7f1e5;font-size:12px;color:#6b5a78;">Invest smart. Live better tomorrow.</td></tr>
    </table>
  </td></tr></table></body></html>`;

  const text = [
    heading.toUpperCase(),
    "",
    ...paragraphs.map((p) => p.replace(/<[^>]+>/g, "")),
    button ? `\n${button.label}: ${button.url}` : "",
    footnote ? `\n${footnote.replace(/<[^>]+>/g, "")}` : "",
  ]
    .filter((l) => l !== undefined)
    .join("\n");

  return { subject, html, text };
}

export const mailVerifyEmail = (name: string, url: string) =>
  layout({
    subject: "Confirm your email address",
    heading: "Confirm your email",
    paragraphs: [
      `Hi ${esc(name)},`,
      "Thanks for signing up as an AskBeulah Realty consultant. Please confirm your email address to continue.",
    ],
    button: { label: "Confirm email", url },
    footnote: "This link expires in 24 hours. If you did not create an account, you can ignore this email.",
  });

export const mailResetPassword = (name: string, url: string) =>
  layout({
    subject: "Reset your password",
    heading: "Reset your password",
    paragraphs: [
      `Hi ${esc(name)},`,
      "We received a request to reset your password. Use the button below to choose a new one.",
    ],
    button: { label: "Choose a new password", url },
    footnote: "This link expires in 1 hour. If you did not ask for this, nothing will change and you can ignore this email.",
  });

export const mailConsultantApproved = (name: string, url: string, code: string) =>
  layout({
    subject: "Your consultant account is approved",
    heading: "You're approved",
    paragraphs: [
      `Hi ${esc(name)},`,
      "Good news: your AskBeulah Realty consultant account is now active. You can log in, share your referral link and start adding leads.",
      `Your referral code is <strong>${esc(code)}</strong>.`,
    ],
    button: { label: "Open your portal", url },
  });

export const mailConsultantSuspended = (name: string) =>
  layout({
    subject: "Your consultant account has been suspended",
    heading: "Account suspended",
    paragraphs: [
      `Hi ${esc(name)},`,
      "Your AskBeulah Realty consultant account has been suspended. If you think this is a mistake, please reply to this email or call us.",
    ],
  });

export const mailAdminNewConsultant = (c: { name: string; email: string; phone: string }, url: string) =>
  layout({
    subject: `New consultant awaiting approval: ${c.name}`,
    heading: "New consultant to approve",
    paragraphs: [
      `<strong>${esc(c.name)}</strong> has confirmed their email and is waiting for approval.`,
      `Email: ${esc(c.email)}<br>Phone: ${esc(c.phone || "not given")}`,
    ],
    button: { label: "Review consultants", url },
  });

export const mailAdminNewLead = (
  l: { name: string; phone: string; plan: string; source: string; consultant?: string; message?: string },
  url: string,
) =>
  layout({
    subject: `New lead: ${l.name}`,
    heading: "New lead",
    paragraphs: [
      `<strong>${esc(l.name)}</strong> (${esc(l.phone)}) came in via ${l.source === "website" ? "the website" : "a consultant"}.`,
      `Plan: ${esc(l.plan || "not chosen")}<br>Consultant: ${esc(l.consultant || "none")}`,
      l.message ? `Message: ${esc(l.message)}` : "",
    ].filter(Boolean),
    button: { label: "Open leads", url },
  });

export const mailConsultantNewReferral = (name: string, leadName: string, url: string) =>
  layout({
    subject: `A new lead came in through your link`,
    heading: "New lead from your link",
    paragraphs: [
      `Hi ${esc(name)},`,
      `<strong>${esc(leadName)}</strong> just sent an enquiry through your referral link. We will follow up with them and keep you updated.`,
    ],
    button: { label: "View your leads", url },
  });

export const mailLeadSold = (name: string, leadName: string, commission: string) =>
  layout({
    subject: `Sale confirmed: ${leadName}`,
    heading: "Congratulations, a sale!",
    paragraphs: [
      `Hi ${esc(name)},`,
      `Your lead <strong>${esc(leadName)}</strong> has been marked as sold.`,
      `Your commission: <strong>${esc(commission)}</strong>. We will let you know when it is paid.`,
    ],
  });

export const mailCommissionPaid = (name: string, leadName: string, commission: string) =>
  layout({
    subject: `Commission paid: ${leadName}`,
    heading: "Commission paid",
    paragraphs: [
      `Hi ${esc(name)},`,
      `Your commission of <strong>${esc(commission)}</strong> for <strong>${esc(leadName)}</strong> has been marked as paid.`,
    ],
  });

export const mailStaffInvite = (name: string, url: string, role: "staff" | "admin") =>
  layout({
    subject: "You've been added to the AskBeulah Realty team",
    heading: "Welcome to the team",
    paragraphs: [
      `Hi ${esc(name)},`,
      `You now have ${role === "admin" ? "administrator" : "staff"} access to the AskBeulah Realty dashboard. Choose a password to finish setting up your account, then log in at the admin page.`,
    ],
    button: { label: "Choose your password", url },
    footnote: "This link expires in 3 days. If you were not expecting this email, you can ignore it.",
  });
