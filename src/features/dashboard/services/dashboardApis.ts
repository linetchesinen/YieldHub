import apiClient from "@/services/auth/authHelpers";

export async function fetchExperts() {
  const response = await apiClient.get("/api/v1/experts");
  return response.data.experts
}
export interface ConversationResponse {
  conversationId: string;
}

export const chatApi = {
  getOrCreateConversation: async (expertId: string): Promise<string> => {
    try {
      const response = await apiClient.post<ConversationResponse>(
        "/api/v1/conversation/get-or-create",
        { expertId }
      );
      return response.data.conversationId; 
    } catch (error: any) {
      console.error("Failed to get or create conversation:", error);
      throw new Error(error?.response?.data?.message || "Could not start chat")
    }
  },

  getMessages: async (conversationId: string) => {
  const response = await apiClient.get(`/api/v1/conversation/${conversationId}`)
  return response.data.messages;
  },

  getConversations: async () => {
  const response = await apiClient.get("/api/v1/conversations")
  return response.data;
  }
};