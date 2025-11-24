import apiClient from "@/services/auth/authHelpers";


export async function onBoardUser(data){
  const response = await apiClient.post("/api/v1/onboarding", data);
  return response.data;
}