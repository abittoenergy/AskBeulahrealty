import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/** A payment plan shown on the website (e.g. "3 Months, ₦45M"). */
const planSchema = new Schema(
  {
    /** Stable id stored on leads. Created from the label and never changed afterwards. */
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 60 },
    label: { type: String, required: true, trim: true, maxlength: 60 },
    /** Shown exactly as typed, e.g. "₦45M". */
    price: { type: String, required: true, trim: true, maxlength: 30 },
    note: { type: String, trim: true, maxlength: 300, default: "" },
    /** Small gold badge on the card, e.g. "Lowest price". */
    tag: { type: String, trim: true, maxlength: 30, default: "" },
    featured: { type: Boolean, default: false },
    features: { type: [String], default: [] },
    active: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export type PlanDoc = InferSchemaType<typeof planSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const Plan: Model<PlanDoc> =
  (mongoose.models.Plan as Model<PlanDoc>) ?? mongoose.model<PlanDoc>("Plan", planSchema);
