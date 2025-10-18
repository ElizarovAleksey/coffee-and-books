import express from "express";
import Event from "../models/Event.js";

const router = express.Router();

// Получить все события
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при загрузке событий" });
  }
});

// Добавить событие
router.post("/", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json({ message: "Событие успешно добавлено" });
  } catch (error) {
    res.status(500).json({ message: "Ошибка при добавлении события" });
  }
});

export default router;
