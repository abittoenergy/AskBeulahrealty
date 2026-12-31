import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

/** A client's feedback, shown in the "Feedback" section of the website. */
const testimonialSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    /** Optional line under the name, e.g. "Estate buyer, Port Harcourt". */
    role: { type: String, trim: true, maxlength: 80, default: "" },
    quote: { type: String, required: true, trim: true, maxlength: 800 },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    published: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true },
);

export type TestimonialDoc = InferSchemaType<typeof testimonialSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const Testimonial: Model<TestimonialDoc> =
  (mongoose.models.Testimonial as Model<TestimonialDoc>) ??
  mongoose.model<TestimonialDoc>("Testimonial", testimonialSchema);
