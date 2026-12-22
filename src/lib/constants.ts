// Plain constants shared by server and client code. Keep mongoose out of this file.

export const USER_ROLES = ["consultant", "admin"] as const;
export const USER_STATUSES = [
  "unverified", // registered, email not yet confirmed
  "pending_approval", // email confirmed, waiting for an admin
  "active",
  "suspended",
] as const;
export type UserRole = (typeof USER_ROLES)[number];
export type UserStatus = (typeof USER_STATUSES)[number];

export const USER_STATUS_LABELS: Record<UserStatus, string> = {
  unverified: "Unverified",
  pending_approval: "Pending approval",
  active: "Active",
  suspended: "Suspended",
};

export const LEAD_STATUSES = [
  "new",
  "contacted",
  "site_visit",
  "negotiating",
  "sold",
  "lost",
] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  site_visit: "Site visit",
  negotiating: "Negotiating",
  sold: "Sold",
  lost: "Lost",
};

export const LEAD_SOURCES = ["consultant", "website"] as const;
export const PLAN_IDS = ["3-months", "6-months", "12-months"] as const;
export type PlanId = (typeof PLAN_IDS)[number];
export const PLAN_LABELS: Record<PlanId, string> = {
  "3-months": "3 months (₦45M)",
  "6-months": "6 months (₦47M)",
  "12-months": "12 months (₦50M)",
};

export const COMMISSION_STATUSES = ["none", "pending", "paid"] as const;
export type CommissionStatus = (typeof COMMISSION_STATUSES)[number];

export const PAGE_SIZE = 15;

/** Cookie that remembers which consultant's referral link a visitor arrived through. */
export const REF_COOKIE = "ab_ref";
export const REF_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
