"use server";

import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { connectDB } from "@/lib/db";
import { Plan } from "@/lib/models/Plan";
import { Post } from "@/lib/models/Post";
import { Testimonial } from "@/lib/models/Testimonial";
import { assertPermission } from "@/lib/auth/dal";
import type { FormState } from "@/lib/form-state";
import { slugify } from "@/lib/slug";
import { formDataToObject, invalid, objectId, planSchema, postSchema, testimonialSchema } from "@/lib/validation";

/** Picks a slug that no other document in the collection is using. */
async function uniqueSlug(
  model: { exists(filter: Record<string, unknown>): Promise<unknown> },
  base: string,
  ignoreId?: string,
) {
  let slug = base;
  for (let n = 2; n < 50; n++) {
    const clash = await model.exists({ slug, ...(ignoreId ? { _id: { $ne: ignoreId } } : {}) });
    if (!clash) return slug;
    slug = `${base}-${n}`;
  }
  return `${base}-${Date.now().toString(36)}`;
}

/* ------------------------------------------------------------------ */
/* Price plans                                                         */
/* ------------------------------------------------------------------ */

export async function savePlanAction(_: FormState, formData: FormData): Promise<FormState> {
  await assertPermission("plans");
  const values = formDataToObject(formData);
  const parsed = planSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const data = {
    ...parsed.data,
    featured: formData.get("featured") === "on",
    active: formData.get("active") === "on",
  };

  await connectDB();
  const id = values.id ? objectId.parse(values.id) : null;
  if (id) {
    // The slug is what leads remember, so it never changes after creation.
    const updated = await Plan.findByIdAndUpdate(id, data, { returnDocument: "after" });
    if (!updated) return { error: "That plan no longer exists.", values };
  } else {
    const slug = await uniqueSlug(Plan, slugify(data.label, "plan"));
    await Plan.create({ ...data, slug });
  }

  updateTag("plans");
  revalidatePath("/admin/plans");
  return { success: id ? "Plan saved." : `“${data.label}” has been added.` };
}

export async function deletePlanAction(formData: FormData) {
  await assertPermission("plans");
  const id = objectId.parse(formData.get("id"));
  await connectDB();
  await Plan.findByIdAndDelete(id);
  updateTag("plans");
  revalidatePath("/admin/plans");
}

/* ------------------------------------------------------------------ */
/* Client feedback                                                     */
/* ------------------------------------------------------------------ */

export async function saveTestimonialAction(_: FormState, formData: FormData): Promise<FormState> {
  await assertPermission("feedback");
  const values = formDataToObject(formData);
  const parsed = testimonialSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const data = { ...parsed.data, published: formData.get("published") === "on" };

  await connectDB();
  const id = values.id ? objectId.parse(values.id) : null;
  if (id) {
    const updated = await Testimonial.findByIdAndUpdate(id, data, { returnDocument: "after" });
    if (!updated) return { error: "That feedback no longer exists.", values };
  } else {
    await Testimonial.create(data);
  }

  updateTag("feedback");
  revalidatePath("/admin/feedback");
  return { success: id ? "Feedback saved." : `Feedback from ${data.name} has been added.` };
}

export async function deleteTestimonialAction(formData: FormData) {
  await assertPermission("feedback");
  const id = objectId.parse(formData.get("id"));
  await connectDB();
  await Testimonial.findByIdAndDelete(id);
  updateTag("feedback");
  revalidatePath("/admin/feedback");
}

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export async function savePostAction(_: FormState, formData: FormData): Promise<FormState> {
  const me = await assertPermission("blog");
  const values = formDataToObject(formData);
  const parsed = postSchema.safeParse(values);
  if (!parsed.success) return invalid(parsed.error, values);
  const d = parsed.data;

  await connectDB();
  const id = values.id ? objectId.parse(values.id) : null;
  const existing = id ? await Post.findById(id) : null;
  if (id && !existing) return { error: "That post no longer exists.", values };

  // Keep the address stable once a post is live, unless the editor changes it on purpose.
  const base = d.slug || existing?.slug || slugify(d.title, "post");
  const slug = await uniqueSlug(Post, base, id ?? undefined);

  const publishing = d.status === "published";
  const publishedAt = publishing ? (existing?.publishedAt ?? new Date()) : (existing?.publishedAt ?? null);

  const data = {
    title: d.title,
    slug,
    excerpt: d.excerpt,
    content: d.content,
    coverImage: d.coverImage,
    author: d.author || me.name,
    status: d.status,
    publishedAt,
  };

  let savedId: string;
  if (existing) {
    existing.set(data);
    await existing.save();
    savedId = String(existing._id);
  } else {
    const created = await Post.create(data);
    savedId = String(created._id);
  }

  updateTag("posts");
  revalidatePath("/admin/blog");
  if (!existing) redirect(`/admin/blog/${savedId}?created=1`);
  return {
    success: publishing ? "Post saved and live on the blog." : "Draft saved. It is not visible on the website yet.",
    values: { ...values, slug },
  };
}

export async function deletePostAction(formData: FormData) {
  await assertPermission("blog");
  const id = objectId.parse(formData.get("id"));
  await connectDB();
  await Post.findByIdAndDelete(id);
  updateTag("posts");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}
