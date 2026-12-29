const express = require("express");
const router = express.Router();

const {
  getBookings,
  getBookingById,
  createBooking,
} = require("../controllers/bookingController");

router.get("/", getBookings);
router.get("/:id", getBookingById);
router.post("/", createBooking);

module.exports = router;