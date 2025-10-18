import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bookingRoutes from "./routes/bookingRoutes.js";
import eventsRoutes from "./routes/eventsRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// === Middleware ===
app.use(cors({ origin: "*", methods: ["GET", "POST", "PUT", "DELETE"] }));
app.use(express.json());

// === Routes ===
app.use("/api/bookings", bookingRoutes);
app.use("/api/events", eventsRoutes);

// === MongoDB Connection ===
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB подключена успешно");
    app.listen(PORT, () =>
      console.log(`🚀 Сервер запущен на порту ${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ Ошибка подключения к MongoDB:", err.message);
    process.exit(1);
  });

// === Health Check ===
app.get("/", (req, res) => {
  res.send("☕ Coffee & Books API работает!");
});
