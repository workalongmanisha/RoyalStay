const Hotel = require("../models/Hotel");

// Get All Hotels
const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.json(hotels);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Hotel By Id
const getHotelById = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel Not Found" });
    }

    res.json(hotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add Hotel
const addHotel = async (req, res) => {
  try {
    const hotel = new Hotel(req.body);

    const savedHotel = await hotel.save();

    res.status(201).json(savedHotel);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Hotel
const updateHotel = async (req, res) => {
  try {
    const updatedHotel = await Hotel.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!updatedHotel) {
      return res.status(404).json({
        message: "Hotel Not Found",
      });
    }

    res.json(updatedHotel);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Delete Hotel
const deleteHotel = async (req, res) => {
  try {
    const deletedHotel = await Hotel.findByIdAndDelete(req.params.id);

    if (!deletedHotel) {
      return res.status(404).json({
        message: "Hotel Not Found",
      });
    }

    res.json({
      message: "Hotel Deleted Successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Export (HAMESHA LAST ME)
module.exports = {
  getHotels,
  getHotelById,
  addHotel,
  updateHotel,
  deleteHotel,
};