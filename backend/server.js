import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";

// Routes
import tourRoute from "./routes/toursRoutes.js";
import authRoute from "./routes/authRoutes.js";
import userRoute from "./routes/userRoutes.js";
import reviewRoute from "./routes/reviewsRoutes.js";
import bookingRoute from "./routes/bookingRoutes.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 8000;

// ======================
// MongoDB Connection
// ======================
mongoose.set("strictQuery", false);

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  }
};

// ======================
// Middlewares
// ======================
const corsOptions = {
  origin: true,
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ======================
// Routes
// ======================
app.use("/api/v1/auth", authRoute);
app.use("/api/v1/tours", tourRoute);
app.use("/api/v1/users", userRoute);
app.use("/api/v1/reviews", reviewRoute);
app.use("/api/v1/bookings", bookingRoute);

// ======================
// Test Route
// ======================
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is working 🚀",
  });
});

// ======================
// Start Server
// ======================
app.listen(port, async () => {
  await connectDB();
  console.log(`🚀 Server running on port ${port}`);
});