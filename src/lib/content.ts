import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { connectDBForCache } from "./db";
import { Plan } from "./models/Plan";
import { Post } from "./models/Post";
import { Testimonial } from "./models/Testimonial";
import { Setting } from "./models/Setting";
import { DEFAULT_PLANS, DEFAULT_TESTIMONIALS } from "./defaults";

/**
 * Public content: payment plans, client feedback and blog posts.
 *
 * Each read is cached and tagged. Admin edits call updateTag() with the same tag,
 * so changes show up on the site straight away. If the database is unreachable the
 * site still renders (with the starter plans and feedback, and no blog posts).
 */

export type PublicPlan = {
  id: string;
  label: string;
  price: string;
  note: string;
  tag: string;
  featured: boolean;
  features: string[];
};

export type PublicTestimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
};

export type PublicPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  publishedAt: string;
};

export type PublicPostFull = PublicPost & { content: string };

const fallbackPlans = (): PublicPlan[] =>
  DEFAULT_PLANS.map((p) => ({
    id: p.slug,
    label: p.label,
    price: p.price,
    note: p.note,
    tag: p.tag,
    featured: p.featured,
    features: p.features,
  }));

const fallbackFeedback = (): PublicTestimonial[] =>
  DEFAULT_TESTIMONIALS.map((t, i) => ({ id: `default-${i}`, name: t.name, role: t.role, quote: t.quote, rating: t.rating }));

export async function getPublicPlans(): Promise<PublicPlan[]> {
  "use cache";
  cacheTag("plans");
  cacheLife("hours");
  try {
    await connectDBForCache();
    const [docs, settings] = await Promise.all([
      Plan.find({ active: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Setting.findOne({ key: "global" }).lean(),
    ]);
    if (docs.length === 0 && !settings?.plansSeeded) return fallbackPlans();
    return docs.map((d) => ({
      id: d.slug,
      label: d.label,
      price: d.price,
      note: d.note ?? "",
      tag: d.tag ?? "",
      featured: Boolean(d.featured),
      features: d.features ?? [],
    }));
  } catch (err) {
    console.error("[content] could not load plans", err);
    cacheLife("seconds");
    return fallbackPlans();
  }
}

export async function getPublicTestimonials(): Promise<PublicTestimonial[]> {
  "use cache";
  cacheTag("feedback");
  cacheLife("hours");
  try {
    await connectDBForCache();
    const [docs, settings] = await Promise.all([
      Testimonial.find({ published: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Setting.findOne({ key: "global" }).lean(),
    ]);
    if (docs.length === 0 && !settings?.feedbackSeeded) return fallbackFeedback();
    return docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      role: d.role ?? "",
      quote: d.quote,
      rating: d.rating ?? 5,
    }));
  } catch (err) {
    console.error("[content] could not load feedback", err);
    cacheLife("seconds");
    return fallbackFeedback();
  }
}

export async function getPublishedPosts(limit = 50): Promise<PublicPost[]> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  try {
    await connectDBForCache();
    const docs = await Post.find({ status: "published" })
      .select("-content")
      .sort({ publishedAt: -1 })
      .limit(limit)
      .lean();
    return docs.map((d) => ({
      id: String(d._id),
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt ?? "",
      coverImage: d.coverImage ?? "",
      author: d.author ?? "",
      publishedAt: (d.publishedAt ?? d.createdAt).toISOString(),
    }));
  } catch (err) {
    console.error("[content] could not load posts", err);
    cacheLife("seconds");
    return [];
  }
}

export async function getPublishedPost(slug: string): Promise<PublicPostFull | null> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  try {
    await connectDBForCache();
    const d = await Post.findOne({ slug, status: "published" }).lean();
    if (!d) return null;
    return {
      id: String(d._id),
      slug: d.slug,
      title: d.title,
      excerpt: d.excerpt ?? "",
      coverImage: d.coverImage ?? "",
      author: d.author ?? "",
      publishedAt: (d.publishedAt ?? d.createdAt).toISOString(),
      content: d.content,
    };
  } catch (err) {
    console.error("[content] could not load post", err);
    cacheLife("seconds");
    return null;
  }
}
