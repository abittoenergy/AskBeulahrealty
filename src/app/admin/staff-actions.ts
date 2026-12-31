"use server";

import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { User } from "@/lib/models/User";
import { assertActive } from "@/lib/auth/dal";
import { createToken, hashPassword, hoursFromNow } from "@/lib/auth/crypto";
import { PERMISSION_IDS } from "@/lib/constants";
import { sendStaffInviteEmail } from "@/lib/mail/send";
import { rateLimit } from "@/lib/ratelimit";
import type { FormState } from "@/lib/form-state";
import { formDataToObject, invalid, objectId, staffSchema } from "@/lib/validation";

const INVITE_HOURS = 72;

const permissionsFrom = (formData: FormData) =>
  formData
    .getAll("permissions")
    .map(String)
    .filter((p): p is (typeof PERMISSION_IDS)[number] => (PERMISSION_IDS as string[]).includes(p));

/** Only full admins manage the team. */
const requireOwner = () => assertActive("admin");

export async function createStaffAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await requireOwner();
  const values = formDataToObject(formData);
  const parsed = staffSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const d = parsed.data;
  if (!(await rateLimit("staff-create", 20, 60 * 60_000, me.id))) {
    return { error: "Too many accounts created. Please try again later.", values };
  }

  await connectDB();
  if (await User.exists({ email: d.email })) {
    return { error: "That email is already registered.", fieldErrors: { email: ["Already in use"] }, values };
  }

  // The person chooses their own password from the emailed link; until then this one is unusable.
  const { token, hash } = createToken();
  const now = new Date();
  await User.create({
    name: d.name,
    email: d.email,
    phone: d.phone,
    role: d.role,
    permissions: d.role === "staff" ? permissionsFrom(formData) : [],
    passwordHash: await hashPassword(createToken().token),
    status: "active",
    emailVerifiedAt: now,
    approvedAt: now,
    approvedBy: me.id,
    resetTokenHash: hash,
    resetTokenExpires: hoursFromNow(INVITE_HOURS),
  });
  await sendStaffInviteEmail(d.email, d.name, token, d.role);

  revalidatePath("/admin/staff");
  return { success: `${d.name} has been added. We emailed them a link to choose a password.` };
}

export async function updateStaffAction(_: FormState, formData: FormData): Promise<FormState> {
  await requireOwner();
  const values = formDataToObject(formData);
  const id = objectId.parse(values.id);
  const parsed = staffSchema.pick({ name: true, phone: true }).safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);

  await connectDB();
  const res = await User.updateOne(
    { _id: id, role: "staff" },
    { name: parsed.data.name, phone: parsed.data.phone, permissions: permissionsFrom(formData) },
  );
  if (!res.matchedCount) return { error: "That staff member was not found.", values };

  revalidatePath("/admin/staff");
  return { success: "Saved. Changes apply the next time they open a page." };
}

export async function setStaffStatusAction(formData: FormData) {
  await requireOwner();
  const id = objectId.parse(formData.get("id"));
  const status = String(formData.get("status"));
  if (status !== "active" && status !== "suspended") throw new Error("Invalid status");

  await connectDB();
  await User.updateOne({ _id: id, role: "staff" }, { status });
  revalidatePath("/admin/staff");
}

export async function resendStaffInviteAction(formData: FormData) {
  const me = await requireOwner();
  const id = objectId.parse(formData.get("id"));
  if (!(await rateLimit("staff-invite", 10, 60 * 60_000, me.id))) return;

  await connectDB();
  const user = await User.findOne({ _id: id, role: { $in: ["staff", "admin"] } }).select("+resetTokenHash");
  if (!user) return;
  const { token, hash } = createToken();
  user.resetTokenHash = hash;
  user.resetTokenExpires = hoursFromNow(INVITE_HOURS);
  await user.save();
  await sendStaffInviteEmail(user.email, user.name, token, user.role === "admin" ? "admin" : "staff");
  revalidatePath("/admin/staff");
}

export async function deleteStaffAction(formData: FormData) {
  await requireOwner();
  const id = objectId.parse(formData.get("id"));
  await connectDB();
  await User.deleteOne({ _id: id, role: "staff" });
  revalidatePath("/admin/staff");
}
