const Booking = require("../models/Booking");

const getBookings = async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
};

const getBookingById = async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  res.json(booking);
};

const createBooking = async (req, res) => {
  const booking = await Booking.create(req.body);
  res.status(201).json(booking);
};

module.exports = {
  getBookings,
  getBookingById,
  createBooking,
};