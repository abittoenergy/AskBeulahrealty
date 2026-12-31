import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/** A single document holding site-wide settings. */
const settingSchema = new Schema(
  {
    key: { type: String, default: "global", unique: true },
    /** Percentage of the sale amount paid to a consultant. */
    commissionRate: { type: Number, default: 0, min: 0, max: 100 },
    /** When true, new consultants wait for admin approval after verifying their email. */
    requireApproval: { type: Boolean, default: true },
    /** The starter plans and testimonials are added to the database once, then owned by the admins. */
    plansSeeded: { type: Boolean, default: false },
    feedbackSeeded: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export type SettingDoc = InferSchemaType<typeof settingSchema>;

export const Setting: Model<SettingDoc> =
  (mongoose.models.Setting as Model<SettingDoc>) ??
  mongoose.model<SettingDoc>("Setting", settingSchema);

export async function getSettings() {
  const doc = await Setting.findOneAndUpdate(
    { key: "global" },
    { $setOnInsert: { key: "global" } },
    { upsert: true, returnDocument: "after", lean: true },
  );
  return {
    commissionRate: doc?.commissionRate ?? 0,
    requireApproval: doc?.requireApproval ?? true,
  };
}
