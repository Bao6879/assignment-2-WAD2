import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CommentSchema = new Schema(
  {
    targetKind: {
      type: String,
      enum: ["universe", "civilization", "event"],
      required: true,
    },
    targetId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    authorId: {
      type: Schema.Types.ObjectId,
      ref: "God",
      required: true,
    },
    body: { type: String, required: true, trim: true, maxLength: 1000 },
    parentId: { type: Schema.Types.ObjectId, ref: "Comment", default: null },
    likes: { type: [{ type: Schema.Types.ObjectId, ref: "God" }] },
    dislikes: { type: [{ type: Schema.Types.ObjectId, ref: "God" }] },
    mentions: { type: [{ type: Schema.Types.ObjectId, ref: "God" }] },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  },
);

export default mongoose.model("Comment", CommentSchema, "comments");
