import http from "http";
import { Server } from "socket.io";
import app from "./app.js"; 
import { handleSendMessage } from "./controllers/message.controller.js";

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://ph4mscjv-5173.euw.devtunnels.ms",
    credentials: true
  }
});

let onlineUsers = new Map();

// SOCKET EVENTS
io.on("connection", (socket) => {
  // console.log("🔌 New socket connected:", socket.id);

  socket.on("register", (userId) => {
    // onlineUsers.set(userId, socket.id);
    // console.log("User registered:", userId);
  });

  // Handle sending a message
 socket.on("send_message", async (msg) => {
  try {
    await handleSendMessage(msg, io, socket, onlineUsers);
  } catch (err) {
    console.error(err);
  }
});

  // When disconnected
  socket.on("disconnect", () => {
    for (let [userId, sockId] of onlineUsers.entries()) {
      if (sockId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    // console.log("Socket disconnected:", socket.id);
  });
});

export default server;
