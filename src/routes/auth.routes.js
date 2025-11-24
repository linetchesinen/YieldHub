import { Router } from "express";
import { 
    forgotPassword, getMe, loginUser,
     logoutUser, refreshAccessToken,
      registerUser, resendOtp, 
      resetPassword, verifyCode, verifyResetCode
     } from "../controllers/auth.controller.js";



const authRouter = Router()

authRouter.post("/auth/register",registerUser)
authRouter.post("/auth/login",loginUser)
authRouter.post("/auth/logout",logoutUser)
authRouter.post("/auth/verify-email",verifyCode)
authRouter.post("/auth/resend-otp",resendOtp)
authRouter.post("/auth/reset-password",resetPassword)
authRouter.post("/auth/forgot-password",forgotPassword)
authRouter.post("/auth/verify-resetcode",verifyResetCode)
authRouter.post("/auth/refresh-token",refreshAccessToken)
authRouter.get("/auth/me",getMe)




export default authRouter