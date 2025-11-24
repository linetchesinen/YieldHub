import session from "express-session";
import MongoStore from "connect-mongo";
import { MONGO_URL, SESSION_SECRET } from "../config/config.js";
import jwt from "jsonwebtoken";

export const sessionMiddleware = session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: MONGO_URL,
    collectionName: "sessions",
  }),
  cookie: {
    maxAge: 1000 * 60 * 15, 
    secure: true,
    httpOnly: true,
  },
});




export const protect = (req, res, next) => {
  const token = req.cookies.accessToken;

  if (!token) {
    return res.status(401).json({ message: "Not authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.id = decoded.id;   // Attach user id here
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};
