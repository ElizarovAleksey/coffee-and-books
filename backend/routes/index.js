import express from "express";
import bookingRoutes from "./bookingRoutes.js";
import menuRoutes from "./menu.js";
import reviewRoutes from "./reviews.js";

const router = express.Router();

router.use("/bookings", bookingRoutes);
router.use("/menu", menuRoutes);
router.use("/reviews", reviewRoutes);

export default router;
