import "server-only";
import mongoose from "mongoose";
import { connectDB } from "./db";
import { Lead } from "./models/Lead";
import { User } from "./models/User";
import { LEAD_STATUSES, PAGE_SIZE, USER_STATUSES } from "./constants";

const oid = (id: string) => new mongoose.Types.ObjectId(id);

export function parsePage(raw: string | string[] | undefined) {
  const n = Number(Array.isArray(raw) ? raw[0] : raw);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

export function parseEnum<T extends string>(raw: string | string[] | undefined, allowed: readonly T[]) {
  const v = Array.isArray(raw) ? raw[0] : raw;
  return allowed.includes(v as T) ? (v as T) : undefined;
}

/* ---------------- consultant ---------------- */

export async function getConsultantStats(userId: string) {
  await connectDB();
  const [row] = await Lead.aggregate<{
    total: number;
    open: number;
    sold: number;
    pending: number;
    paid: number;
  }>([
    { $match: { consultant: oid(userId) } },
    {
      $group: {
        _id: null,
        total: { $sum: 1 },
        open: { $sum: { $cond: [{ $in: ["$status", ["new", "contacted", "site_visit", "negotiating"]] }, 1, 0] } },
        sold: { $sum: { $cond: [{ $eq: ["$status", "sold"] }, 1, 0] } },
        pending: { $sum: { $cond: [{ $eq: ["$commissionStatus", "pending"] }, "$commissionAmount", 0] } },
        paid: { $sum: { $cond: [{ $eq: ["$commissionStatus", "paid"] }, "$commissionAmount", 0] } },
      },
    },
  ]);
  return row ?? { total: 0, open: 0, sold: 0, pending: 0, paid: 0 };
}

export async function getConsultantLeads(userId: string, status: string | undefined, page: number) {
  await connectDB();
  const filter: Record<string, unknown> = { consultant: oid(userId), ...(status ? { status } : {}) };
  const [items, total] = await Promise.all([
    Lead.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .select("-adminNote")
      .lean(),
    Lead.countDocuments(filter),
  ]);
  return { items, total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

/* ---------------- admin ---------------- */

export async function getAdminStats() {
  await connectDB();
  const [users, leads, money] = await Promise.all([
    User.aggregate<{ _id: string; n: number }>([
      { $match: { role: "consultant" } },
      { $group: { _id: "$status", n: { $sum: 1 } } },
    ]),
    Lead.aggregate<{ _id: string; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
    Lead.aggregate<{ sales: number; pending: number; paid: number }>([
      {
        $group: {
          _id: null,
          sales: { $sum: { $cond: [{ $eq: ["$status", "sold"] }, "$saleAmount", 0] } },
          pending: { $sum: { $cond: [{ $eq: ["$commissionStatus", "pending"] }, "$commissionAmount", 0] } },
          paid: { $sum: { $cond: [{ $eq: ["$commissionStatus", "paid"] }, "$commissionAmount", 0] } },
        },
      },
    ]),
  ]);

  const byUser = Object.fromEntries(USER_STATUSES.map((s) => [s, 0])) as Record<(typeof USER_STATUSES)[number], number>;
  for (const r of users) byUser[r._id as keyof typeof byUser] = r.n;
  const byLead = Object.fromEntries(LEAD_STATUSES.map((s) => [s, 0])) as Record<(typeof LEAD_STATUSES)[number], number>;
  for (const r of leads) byLead[r._id as keyof typeof byLead] = r.n;

  return {
    consultants: byUser,
    leads: byLead,
    leadTotal: Object.values(byLead).reduce((a, b) => a + b, 0),
    consultantTotal: Object.values(byUser).reduce((a, b) => a + b, 0),
    money: money[0] ?? { sales: 0, pending: 0, paid: 0 },
  };
}

export async function getAdminLeads(opts: { status?: string; commission?: string; consultant?: string; page: number }) {
  await connectDB();
  const filter: Record<string, unknown> = {};
  if (opts.status) filter.status = opts.status;
  if (opts.commission) filter.commissionStatus = opts.commission;
  if (opts.consultant) filter.consultant = oid(opts.consultant);

  const [items, total] = await Promise.all([
    Lead.find(filter)
      .sort({ createdAt: -1 })
      .skip((opts.page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .populate<{ consultant: { _id: mongoose.Types.ObjectId; name: string; referralCode?: string } | null }>(
        "consultant",
        "name referralCode",
      )
      .lean(),
    Lead.countDocuments(filter),
  ]);
  return { items, total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function getAdminConsultants(status: string | undefined, page: number) {
  await connectDB();
  const filter: Record<string, unknown> = { role: "consultant", ...(status ? { status } : {}) };
  const [users, total] = await Promise.all([
    User.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),
    User.countDocuments(filter),
  ]);

  // Lead and sales totals per consultant on this page.
  const ids = users.map((u) => u._id);
  const totals = await Lead.aggregate<{ _id: mongoose.Types.ObjectId; leads: number; sold: number; commission: number }>([
    { $match: { consultant: { $in: ids } } },
    {
      $group: {
        _id: "$consultant",
        leads: { $sum: 1 },
        sold: { $sum: { $cond: [{ $eq: ["$status", "sold"] }, 1, 0] } },
        commission: { $sum: "$commissionAmount" },
      },
    },
  ]);
  const map = new Map(totals.map((t) => [String(t._id), t]));
  const items = users.map((u) => ({ ...u, stats: map.get(String(u._id)) ?? { leads: 0, sold: 0, commission: 0 } }));
  return { items, total, pages: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
}

export async function countConsultantsByStatus() {
  await connectDB();
  const rows = await User.aggregate<{ _id: string; n: number }>([
    { $match: { role: "consultant" } },
    { $group: { _id: "$status", n: { $sum: 1 } } },
  ]);
  return Object.fromEntries(rows.map((r) => [r._id, r.n])) as Record<string, number>;
}
