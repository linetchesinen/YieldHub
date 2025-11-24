import{ Router } from "express";
import { completeOnboarding } from "../controllers/onboarding.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const onboardingRouter = Router();

onboardingRouter.post("/onboarding",protect,completeOnboarding);

export default onboardingRouter;
