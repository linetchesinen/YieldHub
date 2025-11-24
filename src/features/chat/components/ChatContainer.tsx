import { useEffect, useState } from "react";
import { ChatMessages } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import type { ChatMessage } from "../types/chat";
import { useAuth } from "@/contexts/AuthContext";
import { chatApi } from "@/features/dashboard/services/dashboardApis";
import { useDashboard } from "@/features/dashboard/context/DashboardContext";

export function ChatContainer({ conversationId }: { conversationId: string }) {
  const { socket, user } = useAuth();
  const { selectedChatUser } = useDashboard();
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  if (!selectedChatUser)
    return (
      <div className="flex items-center justify-center h-full bg-background text-text-secondary text-lg font-medium">
        Select a chat to start messaging
      </div>
    );

  // == LOAD OLD MESSAGES
  useEffect(() => {
    if (!conversationId) return;

    chatApi.getMessages(conversationId).then((msgs) => {
      const mapped = msgs.map((m: any) => ({
        id: m._id,
        role: m.senderId === user.id ? "user" : "assistant",
        content: m.content,
        timestamp: new Date(m.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));

      setMessages(mapped);
    });
  }, [conversationId, user.id]);

  // === ADD WELCOME MESSAGE
  useEffect(() => {
    if (messages.length === 0 && selectedChatUser) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: `You are now chatting with ${selectedChatUser.name}.`,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }
  }, [selectedChatUser]);

  // LISTEN FOR CHATS IN REAL TIME
  useEffect(() => {
    if (!socket) return;

    const handleReceive = (msg: any) => {
      if (msg.conversationId !== conversationId) return;
      if (msg.senderId === user.id) return;

      setMessages((prev) => [
        ...prev,
        {
          id: msg._id ?? Date.now().toString(),
          role: "assistant",
          content: msg.content,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    };

    socket.on("receive_message", handleReceive);
    return () => socket.off("receive_message", handleReceive);
  }, [socket, conversationId, user.id]);

  const handleSend = (text: string) => {
    if (!selectedChatUser) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);

    socket.emit("send_message", {
      conversationId,
      senderId: user.id,
      receiverId: selectedChatUser.id,
      content: text,
    });
  };

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground text-base font-normal">
      <ChatMessages messages={messages} />
      <ChatInput onSend={handleSend} />
    </div>
  );
}
