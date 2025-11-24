import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true
    },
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
    score: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, maxlength: 500 },
    visible: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export default mongoose.model("Rating", ratingSchema);
