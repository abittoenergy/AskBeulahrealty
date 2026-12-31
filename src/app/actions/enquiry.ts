"use server";

import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import { Lead } from "@/lib/models/Lead";
import { User } from "@/lib/models/User";
import { alertAdminNewLead, sendNewReferralEmail } from "@/lib/mail/send";
import { resolvePlan } from "@/lib/plans";
import { rateLimit } from "@/lib/ratelimit";
import { REF_COOKIE } from "@/lib/constants";
import { enquirySchema, formDataToObject } from "@/lib/validation";

/**
 * Saves an enquiry from the public site. If the visitor arrived through a consultant's
 * referral link, the lead is credited to that consultant.
 * Failures are reported but never block the WhatsApp hand-off on the client.
 */
export async function submitEnquiry(formData: FormData): Promise<{ ok: boolean }> {
  const parsed = enquirySchema.safeParse(formDataToObject(formData));
  if (!parsed.success) return { ok: false };
  if (!(await rateLimit("enquiry", 6, 60 * 60_000))) return { ok: false };

  try {
    await connectDB();

    const code = (await cookies()).get(REF_COOKIE)?.value?.toUpperCase();
    const consultant = code
      ? await User.findOne({ referralCode: code, role: "consultant", status: "active" }).lean()
      : null;

    const lead = await Lead.create({
      ...parsed.data,
      ...(await resolvePlan(parsed.data.plan)),
      consultant: consultant?._id ?? null,
      source: "website",
    });

    await Promise.all([
      alertAdminNewLead({
        name: lead.name,
        phone: lead.phone,
        plan: lead.planLabel,
        source: "website",
        consultant: consultant?.name,
        message: lead.message,
      }),
      consultant ? sendNewReferralEmail(consultant.email, consultant.name, lead.name) : null,
    ]);
    return { ok: true };
  } catch (err) {
    console.error("[enquiry] failed to save lead", err);
    return { ok: false };
  }
}
