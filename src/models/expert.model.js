import mongoose from "mongoose";

const expertSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },
    qualifications: [{ type: String }],
    specialties: [{ type: String }],
    bio: { type: String, maxlength: 600 },
    verified: {
      status: { type: Boolean, default: false },
      date: Date
    },
    ratingAvg: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
    responseTimeAvg: { type: Number, default: 0 },
    availableSlots: [{ type: Date }],
    available: { type: Boolean, default: true },
    region: String,
    country: String,
    socialMedia: [{ platform: String, url: String }],
    profileImage: { type: String, default: "" },
    contacts: [{ type: String }]
  },
  { timestamps: true }
);

export default mongoose.model("Expert", expertSchema);
