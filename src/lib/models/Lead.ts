import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import {
  COMMISSION_STATUSES,
  LEAD_SOURCES,
  LEAD_STATUSES,
} from "../constants";

const leadSchema = new Schema(
  {
    consultant: { type: Schema.Types.ObjectId, ref: "User", default: null, index: true },
    source: { type: String, enum: LEAD_SOURCES, required: true },

    name: { type: String, required: true, trim: true, maxlength: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160, default: "" },
    estate: { type: String, default: "The Highland Pinnacle Estate" },
    /** Slug of the plan the client chose, and its label at the time (plans can be renamed later). */
    plan: { type: String, trim: true, maxlength: 60, default: "" },
    planLabel: { type: String, trim: true, maxlength: 120, default: "" },
    message: { type: String, trim: true, maxlength: 1000, default: "" },

    status: { type: String, enum: LEAD_STATUSES, default: "new", index: true },
    adminNote: { type: String, trim: true, maxlength: 1000, default: "" },

    // Filled in by an admin when a lead is marked as sold.
    saleAmount: { type: Number, default: 0, min: 0 },
    commissionRate: { type: Number, default: 0, min: 0, max: 100 },
    commissionAmount: { type: Number, default: 0, min: 0 },
    commissionStatus: { type: String, enum: COMMISSION_STATUSES, default: "none", index: true },
    soldAt: { type: Date, default: null },
    commissionPaidAt: { type: Date, default: null },
  },
  { timestamps: true },
);

leadSchema.index({ createdAt: -1 });

export type LeadDoc = InferSchemaType<typeof leadSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const Lead: Model<LeadDoc> =
  (mongoose.models.Lead as Model<LeadDoc>) ?? mongoose.model<LeadDoc>("Lead", leadSchema);
