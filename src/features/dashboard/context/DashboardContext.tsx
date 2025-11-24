import { createContext, useContext, useEffect, useState } from "react";
import { chatApi } from "../services/dashboardApis";

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [activeSection, setActiveSection] = useState("chats");
  const [selectedChatUser, setSelectedChatUser] = useState(null);
  const [selectedConversationId, setSelectedConversationId] = useState(null);

  // store list of experts
  const [chatHistory, setChatHistory] = useState([]);
    useEffect(() => {
    async function loadHistory() {
      try {
        const conversations = await chatApi.getConversations();
        setChatHistory(conversations);
      } catch (err) {
        console.error("Failed to load chat history:", err);
      }
    }

    loadHistory();
  }, []);
  // console.log(chatHistory)

  return (
    <DashboardContext.Provider
      value={{
        activeSection,
        setActiveSection,
        selectedChatUser,
        setSelectedChatUser,
        selectedConversationId,
        setSelectedConversationId,
        chatHistory,
        setChatHistory,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  return useContext(DashboardContext);
}
