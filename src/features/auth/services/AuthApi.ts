import apiClient from "@/services/auth/authHelpers";


export async function loginUser(data){
  const response = await apiClient.post("/api/v1/auth/login", data);
  return response.data;
}

export async function signupUser(data){
  const response = await apiClient.post("/api/v1/auth/register", data);
  return response.data;
}

export async function logoutUser(){
  const response = await apiClient.post("/api/v1/auth/logout");
  return response.data;
}



export async function verifyEmail(data) {
  const res = await apiClient.post("/api/v1/auth/verify-email",data);
  return res.data;
}

export async function resendOtp(data) {
  const res = await apiClient.post("/api/v1/auth/resend-otp",data);
  return res.data;
}

export async function resetPassword(data) {
  const res = await apiClient.post("/api/v1/auth/reset-password",data);
  return res.data;
}

export async function forgotPassword(data) {
  const res = await apiClient.post("/api/v1/auth/forgot-password",data);
  return res.data;
}
export async function verifyResetCode(data) {
  const res = await apiClient.post("/api/v1/auth/verify-resetcode",data);
  return res.data;
}

export async function fetchMe() {
  const res = await apiClient.get("/api/v1/auth/me")
  return res.data; 
}
export async function getNewAccessToken() {
  const res = await apiClient.post("/api/v1/auth/refresh-token");
  return res.data.accessToken;
}
