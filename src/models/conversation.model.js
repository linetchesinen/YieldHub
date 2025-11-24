import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    farmerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    expertId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    topic: { type: Object, default: {} },
    tags: [{ type: String }],
    status: {
      type: String,
      enum: ["open", "closed", "pending"],
      default: "open"
    },
    lastMessageAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Conversation", conversationSchema);
