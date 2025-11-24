import { config } from "dotenv";
import path from "path";

const envFile = path.resolve(process.cwd(),".env");

config({ path: envFile });

export const {
  PORT,
  MONGO_URL,
  GMAIL_USER,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
  GOOGLE_REFRESH_TOKEN,
  GOOGLE_REDIRECT_URI,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  SESSION_SECRET,
  JWT_REFRESH_SECRET
} = process.env;
