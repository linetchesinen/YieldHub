import { Router } from "express";
import { getExperts } from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const userRouter = Router()

userRouter.get("/experts",protect, getExperts);

export default userRouter
