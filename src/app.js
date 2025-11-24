import express from "express";

import cors from 'cors';
import cookieParser from 'cookie-parser';
import { sessionMiddleware } from "./middlewares/auth.middleware.js";


connectDB()




import { PORT } from "./config/config.js";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import onboardingRouter from "./routes/onboarding.routes.js";
import userRouter from "./routes/user.routes.js";
import conversationRouter from "./routes/conversation.routes.js";

const app = express()
app.set("trust proxy", 1);
app.use(cookieParser());
app.use(express.json());
app.use(sessionMiddleware)


app.use(cors(
    {   
        origin:"https://ph4mscjv-5173.euw.devtunnels.ms",
        credentials: true
    }
))
app.get("/api/v1",(req,res)=>{
    console.log(req.url)
    res.json({message:"Its working"})
})

app.use("/api/v1",authRouter)
app.use("/api/v1",onboardingRouter)
app.use("/api/v1",userRouter)
app.use("/api/v1",conversationRouter)

export default app
