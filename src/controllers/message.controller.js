// controllers/messageController.js
import Message from "../models/message.model.js";
import Conversation from "../models/conversation.model.js";

export const handleSendMessage = async (msg, io, socket, onlineUsers) => {
    console.log(msg)
  const savedMessage = await Message.create({
    conversationId: msg.conversationId,
    senderId: msg.senderId,
    content: msg.content,
    type: "text",
  });

  await Conversation.findByIdAndUpdate(msg.conversationId, {
    lastMessageAt: new Date(),
  });

  const receiverSocket = onlineUsers.get(msg.receiverId);
  if (receiverSocket) {
    io.to(receiverSocket).emit("receive_message", {
      ...savedMessage.toObject(),
    });
  }

  socket.emit("receive_message", {
    ...savedMessage.toObject(),
  });
};


export const getMessagesByConversation = async (req, res) => {
  try {
    const { conversationId } = req.params;

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: 1 });

    return res.json({ messages });
  } catch (error) {
    console.error("Error fetching messages:", error);
    return res.status(500).json({ message: "Server error" });
  }
};