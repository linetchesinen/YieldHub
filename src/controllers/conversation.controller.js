
import Conversation from "../models/conversation.model.js";
import User from "../models/user.model.js";
import mongoose from "mongoose";

export const getOrCreateConversation = async (req, res) => {
  try {
    const userId = req.id;
    const { expertId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(expertId)) {
      return res.status(400).json({ message: "Invalid expertId" });
    }

    let conversation = await Conversation.findOne({
      farmerId: userId,
      expertId,
    });

    if (!conversation) {
      conversation = await Conversation.create({
        farmerId: userId,
        expertId,
        lastMessageAt: new Date(),
      });
    }

    return res.json({ conversationId: conversation._id });
  } catch (error) {
    console.error("Error in getOrCreateConversation:", error);
    return res.status(500).json({ message: "Server error" });
  }
};


export const getUserConversations = async (req, res) => {
  try {
    const userId = req.id;

    const conversations = await Conversation.find({
      $or: [{ farmerId: userId }, { expertId: userId }]
    }).sort({ lastMessageAt: -1 });

    // Fetch all participants from User collection
    const participantIds = conversations.flatMap(conv => [conv.farmerId, conv.expertId]);
    const users = await User.find({ _id: { $in: participantIds } }).select("name avatar");

    const formatted = conversations.map(conv => {
      const farmer = users.find(u => u._id.toString() === conv.farmerId.toString());
      const expert = users.find(u => u._id.toString() === conv.expertId.toString());

      if (!farmer || !expert) {
        console.warn(" Conversation missing a participant:", conv._id);
        return null;
      }

      const isFarmer = farmer._id.toString() === userId;
      const otherParticipant = isFarmer ? expert : farmer;

      return {
        conversationId: conv._id,
        id: otherParticipant._id,
        name: otherParticipant.name,
        avatar: otherParticipant.avatar || "/default-avatar.png",
        lastMessageAt: conv.lastMessageAt,
      };
    }).filter(Boolean);

    res.json(formatted);

  } catch (err) {
    console.error("Error fetching conversations:", err);
    res.status(500).json({ message: "Failed to load conversations" });
  }
};
