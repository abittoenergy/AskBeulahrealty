import "server-only";
import { env } from "../env";
import { sendMail } from "./transport";
import * as t from "./templates";

type Built = { subject: string; html: string; text: string };

const account = (to: string, m: Built) => sendMail({ profile: "noreply", to, ...m });
const notify = (to: string, m: Built) => sendMail({ profile: "notify", to, ...m });

// Account emails (noreply mailbox)
export const sendVerificationEmail = (to: string, name: string, token: string) =>
  account(to, t.mailVerifyEmail(name, `${env.appUrl}/portal/verify-email?token=${token}`));

export const sendPasswordResetEmail = (to: string, name: string, token: string) =>
  account(to, t.mailResetPassword(name, `${env.appUrl}/portal/reset-password?token=${token}`));

// Consultant notifications (notify mailbox)
export const sendConsultantApproved = (to: string, name: string, code: string) =>
  notify(to, t.mailConsultantApproved(name, `${env.appUrl}/portal`, code));

export const sendConsultantSuspended = (to: string, name: string) =>
  notify(to, t.mailConsultantSuspended(name));

export const sendNewReferralEmail = (to: string, name: string, leadName: string) =>
  notify(to, t.mailConsultantNewReferral(name, leadName, `${env.appUrl}/portal/leads`));

export const sendLeadSoldEmail = (to: string, name: string, leadName: string, commission: string) =>
  notify(to, t.mailLeadSold(name, leadName, commission));

export const sendCommissionPaidEmail = (to: string, name: string, leadName: string, commission: string) =>
  notify(to, t.mailCommissionPaid(name, leadName, commission));

// Admin alerts (notify mailbox, delivered to ADMIN_NOTIFY_EMAIL)
export const alertAdminNewConsultant = (c: { name: string; email: string; phone: string }) =>
  notify(env.adminNotifyEmail, t.mailAdminNewConsultant(c, `${env.appUrl}/admin/consultants?status=pending_approval`));

export const alertAdminNewLead = (l: Parameters<typeof t.mailAdminNewLead>[0]) =>
  notify(env.adminNotifyEmail, t.mailAdminNewLead(l, `${env.appUrl}/admin/leads`));

// Team accounts (noreply mailbox)
export const sendStaffInviteEmail = (to: string, name: string, token: string, role: "staff" | "admin") =>
  account(to, t.mailStaffInvite(name, `${env.appUrl}/portal/reset-password?token=${token}`, role));
