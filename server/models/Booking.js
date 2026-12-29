const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    userId: Number,

    hotelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
    },

    hotelName: String,
    city: String,
    hotelImage: String,

    customerName: String,
    email: String,
    phone: String,

    checkIn: String,
    checkOut: String,

    guests: Number,
    rooms: Number,

    specialRequest: String,

    totalAmount: Number,

    bookingDate: String,

    status: {
      type: String,
      default: "Confirmed",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Booking", bookingSchema);