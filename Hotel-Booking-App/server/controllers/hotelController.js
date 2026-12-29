const Hotel = require("../models/Hotel");

const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();

    console.log("Hotels Found:", hotels.length);
    console.log(hotels);

    res.json(hotels);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getHotels,
  getHotelById,
};