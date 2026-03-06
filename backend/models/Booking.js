import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    userEmail: {
      type: String,
      required: true
    },

    tourName: {
      type: String,
      required: true
    },

    fullName: {
      type: String,
      required: true
    },

    guestSize: {
      type: Number,
      required: true,
      min: 1
    },

    phone: {
      type: String,
      required: true
    },

    bookAt: {
      type: Date,
      required: true
    },

    totalAmount: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);