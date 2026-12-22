import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { env } from "../env";

/**
 * Different kinds of email can go out from different mailboxes.
 *
 *  - noreply: account emails (verify your email, reset password)
 *  - notify:  approvals, lead and commission updates, and admin alerts
 *
 * Each profile reads SMTP_<PROFILE>_HOST / PORT / SECURE / USER / PASS / FROM.
 * Anything missing falls back to the shared SMTP_* variables.
 */
export type MailProfile = "noreply" | "notify";

type Config = {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
};

function read(profile: MailProfile, name: string) {
  return process.env[`SMTP_${profile.toUpperCase()}_${name}`] || process.env[`SMTP_${name}`] || "";
}

export function getMailConfig(profile: MailProfile): Config | null {
  const host = read(profile, "HOST");
  const user = read(profile, "USER");
  const pass = read(profile, "PASS");
  if (!host || !user || !pass) return null;

  const port = Number(read(profile, "PORT") || 465);
  const secureRaw = read(profile, "SECURE");
  return {
    host,
    port,
    secure: secureRaw ? secureRaw === "true" : port === 465,
    user,
    pass,
    from: read(profile, "FROM") || `AskBeulah Realty <${user}>`,
  };
}

const transports = new Map<string, Transporter>();

export function getTransport(profile: MailProfile) {
  const cfg = getMailConfig(profile);
  if (!cfg) return null;
  const id = `${cfg.host}:${cfg.port}:${cfg.user}`;
  let t = transports.get(id);
  if (!t) {
    t = nodemailer.createTransport({
      host: cfg.host,
      port: cfg.port,
      secure: cfg.secure,
      auth: { user: cfg.user, pass: cfg.pass },
    });
    transports.set(id, t);
  }
  return { transport: t, from: cfg.from };
}

export type MailInput = {
  profile: MailProfile;
  to: string;
  subject: string;
  html: string;
  text: string;
};

/**
 * Sends an email. Never throws: a mail outage must not break sign-up or lead capture.
 * Without SMTP settings in development, the message is printed to the console instead,
 * so verification and reset links are still usable while building.
 */
export async function sendMail({ profile, to, subject, html, text }: MailInput) {
  if (!to) return false;
  const t = getTransport(profile);

  if (!t) {
    if (env.isProd) {
      console.error(`[mail] SMTP for "${profile}" is not configured. Could not send "${subject}" to ${to}.`);
    } else {
      console.info(`\n[mail:dev] To: ${to}\n[mail:dev] Subject: ${subject}\n${text}\n`);
    }
    return false;
  }

  try {
    await t.transport.sendMail({
      from: t.from,
      to,
      subject,
      html,
      text,
      replyTo: env.supportEmail || undefined,
    });
    return true;
  } catch (err) {
    console.error(`[mail] Failed to send "${subject}" to ${to}:`, err);
    return false;
  }
}
