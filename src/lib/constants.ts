// Plain constants shared by server and client code. Keep mongoose out of this file.

export const USER_ROLES = ["consultant", "admin", "staff"] as const;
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

/** What a staff member can be allowed to do. Admins can do everything. */
export const PERMISSIONS = [
  { id: "leads", label: "Leads", hint: "View and update all leads" },
  { id: "consultants", label: "Consultants", hint: "Approve and suspend consultants" },
  { id: "commissions", label: "Commissions", hint: "Mark commissions as paid" },
  { id: "plans", label: "Price plans", hint: "Create and edit payment plans" },
  { id: "blog", label: "Blog", hint: "Write and publish blog posts" },
  { id: "feedback", label: "Client feedback", hint: "Add and edit testimonials" },
] as const;
export type Permission = (typeof PERMISSIONS)[number]["id"];
export const PERMISSION_IDS = PERMISSIONS.map((p) => p.id) as Permission[];

export const POST_STATUSES = ["draft", "published"] as const;
export type PostStatus = (typeof POST_STATUSES)[number];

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
// Payment plans now live in the database (admin > Price plans). These labels are only
// used to describe leads that were saved before plans became editable.
export const LEGACY_PLAN_LABELS: Record<string, string> = {
  "3-months": "3 months (₦45M)",
  "6-months": "6 months (₦47M)",
  "12-months": "12 months (₦50M)",
};

export function planLabelFor(plan: string, planLabel?: string | null) {
  return planLabel || LEGACY_PLAN_LABELS[plan] || plan || "";
}

export const COMMISSION_STATUSES = ["none", "pending", "paid"] as const;
export type CommissionStatus = (typeof COMMISSION_STATUSES)[number];

export const PAGE_SIZE = 15;

/** Cookie that remembers which consultant's referral link a visitor arrived through. */
export const REF_COOKIE = "ab_ref";
export const REF_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days
