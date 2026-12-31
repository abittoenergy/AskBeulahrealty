import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";
import { POST_STATUSES } from "../constants";

const postSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 120 },
    excerpt: { type: String, trim: true, maxlength: 300, default: "" },
    /** Plain text with a little formatting: "## Heading", "- list", **bold**, [link](https://...). */
    content: { type: String, required: true, maxlength: 50_000 },
    coverImage: { type: String, trim: true, maxlength: 500, default: "" },
    status: { type: String, enum: POST_STATUSES, default: "draft", index: true },
    publishedAt: { type: Date, default: null, index: true },
    author: { type: String, trim: true, maxlength: 80, default: "" },
  },
  { timestamps: true },
);

postSchema.index({ status: 1, publishedAt: -1 });

export type PostDoc = InferSchemaType<typeof postSchema> & {
  _id: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const Post: Model<PostDoc> =
  (mongoose.models.Post as Model<PostDoc>) ?? mongoose.model<PostDoc>("Post", postSchema);
