import "server-only";
import { Plan } from "./models/Plan";
import { Post } from "./models/Post";
import { Setting } from "./models/Setting";
import { Testimonial } from "./models/Testimonial";
import { DEFAULT_PLANS, DEFAULT_TESTIMONIALS } from "./defaults";

/**
 * Copies the starter plans / testimonials into the database the first time an admin
 * opens the page. The flag flips atomically, so it only ever happens once, and
 * deleting everything afterwards does not bring the starter content back.
 */
export async function ensurePlansSeeded() {
  await Setting.updateOne({ key: "global" }, { $setOnInsert: { key: "global" } }, { upsert: true });
  const flipped = await Setting.findOneAndUpdate(
    { key: "global", plansSeeded: { $ne: true } },
    { $set: { plansSeeded: true } },
    { returnDocument: "after" },
  );
  if (flipped && (await Plan.estimatedDocumentCount()) === 0) await Plan.insertMany(DEFAULT_PLANS);
}

export async function ensureFeedbackSeeded() {
  await Setting.updateOne({ key: "global" }, { $setOnInsert: { key: "global" } }, { upsert: true });
  const flipped = await Setting.findOneAndUpdate(
    { key: "global", feedbackSeeded: { $ne: true } },
    { $set: { feedbackSeeded: true } },
    { returnDocument: "after" },
  );
  if (flipped && (await Testimonial.estimatedDocumentCount()) === 0) {
    await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
  }
}

export const listPlans = () => Plan.find().sort({ order: 1, createdAt: 1 }).lean();
export const listTestimonials = () => Testimonial.find().sort({ order: 1, createdAt: 1 }).lean();
export const listPosts = () =>
  Post.find().select("-content").sort({ createdAt: -1 }).lean();
