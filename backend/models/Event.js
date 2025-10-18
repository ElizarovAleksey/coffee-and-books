import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
  title: String,
  date: String,
  time: String,
  description: String,
  image: String,
  status: { type: String, default: "upcoming" },
});

export default mongoose.model("Event", eventSchema);
