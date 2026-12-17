import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import bookRoutes from "./routes/bookRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import http from "http";
import { Server } from "socket.io";
import Notification from "./models/Notification.js";
import Request from "./models/Request.js";
import Message from "./models/Message.js";
import fs from "fs";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

connectDB();

app.use(cors({ origin: "*" }));
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/upload", uploadRoutes);

app.get("/", (req, res) => {
  res.send("ScholarBridge API is running...");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("register", (userId) => {
    if (userId) {
      onlineUsers.set(userId, socket.id);
      socket.userId = userId;
      console.log(`User ${userId} registered with socket ${socket.id}`);
    }
  });

  socket.on("join_room", (roomId) => {
    socket.join(roomId);
    console.log("Joined room:", roomId);
  });

  socket.on("send_message", async (data) => {
    try {
      const request = await Request.findOne({ roomId: data.room }).populate("book");
      if (!request || !request.book || request.book.isSold) {
        socket.emit("chat_closed", {
          room: data.room,
          message: "This book has been sold or removed.",
        });
        return;
      }

      await Message.create({
        roomId: data.room,
        sender: data.senderId,
        text: data.message,
      });

      io.to(data.room).emit("receive_message", data);

      const isSenderRequester = request.requester.toString() === data.senderId.toString();
      const receiverId = isSenderRequester ? request.book.owner : request.requester;

      await Notification.create({
        user: receiverId,
        type: "message",
        book: request.book._id,
        title: `New message from ${data.senderName || "User"}`,
        message: data.message,
        link: `/chat/${data.room}`,
      });
    } catch (err) {
      console.error("Message error:", err.message);
    }
  });


  socket.on("typing", (data) => {
    socket.to(data.room).emit("typing", { userId: data.userId, name: data.name });
  });

  socket.on("stop_typing", (data) => {
    socket.to(data.room).emit("stop_typing", { userId: data.userId });
  });

  socket.on("disconnect", () => {
    if (socket.userId) onlineUsers.delete(socket.userId);
    console.log("User disconnected:", socket.id);
  });
});

export { io, onlineUsers };

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
