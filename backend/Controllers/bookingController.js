import Booking from "../models/Booking.js";

// ======================
// Create Booking
// ======================
export const createBooking = async (req, res) => {
  try {

    const { tourName, fullName, guestSize, phone, bookAt, totalAmount } = req.body;

    const booking = new Booking({
      userId: req.user.id,
      userEmail: req.user.email,
      tourName,
      fullName,
      guestSize,
      phone,
      bookAt,
      totalAmount
    });

    const savedBooking = await booking.save();

    res.status(200).json({
      success: true,
      message: "Tour booked successfully",
      data: savedBooking
    });

  } catch (err) {

    console.error("Booking Error:", err);

    res.status(500).json({
      success: false,
      message: "Internal server error"
    });

  }
};


// ======================
// Get User Bookings
// ======================
export const getUserBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      userEmail: req.user.email
    });

    res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      data: bookings
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch bookings"
    });

  }
};