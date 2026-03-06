import express from "express";
import protect from "../middleware/authMiddleware.js";
import { createBooking, getUserBookings } from "../controllers/bookingController.js";

const router = express.Router();

// Create booking
router.post("/", protect, createBooking);

// Get logged-in user's bookings
router.get("/my-bookings", protect, getUserBookings);

export default router;