import { Router } from "express";
import { protect } from "../middlewares/auth.middleware.js";
import { getOrCreateConversation, getUserConversations } from "../controllers/conversation.controller.js";
import { getMessagesByConversation } from "../controllers/message.controller.js"

const conversationRouter = Router();
conversationRouter.post("/conversation/get-or-create", protect, getOrCreateConversation)
conversationRouter.get("/conversation/:conversationId",protect, getMessagesByConversation)
conversationRouter.get("/conversations", protect, getUserConversations);

export default conversationRouter;
