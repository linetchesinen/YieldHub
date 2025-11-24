import Expert from "../models/expert.model.js";
import User from "../models/user.model.js";

export const getExperts = async (req, res) => {
  try {
    const users = await User.find({ role: "expert", verified: true });

    const expertProfiles = await Expert.find({ userId: { $in: users.map(u => u._id) } });
    const formatted = users.map((user) => {
      const profile = expertProfiles.find((ex) => ex.userId.toString() === user._id.toString());
      return {
        id: user._id, // always User _id
        name: user.name,
        specialization: profile?.specialties?.join(", ") || "Not specified",
        experience: profile?.qualifications?.join(", ") || "Professional Expert",
        rating: profile?.ratingAvg || 0,
        avatar: user.avatar || profile?.profileImage || "/default-avatar.png",
      };
    });

    res.status(200).json({ success: true, experts: formatted });
  } catch (error) {
    console.error("Get experts error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
