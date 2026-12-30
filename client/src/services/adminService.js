import axios from "axios";

const API = "https://royalstay-backend-bgnz.onrender.com/api/hotels";

// Get All Hotels
export const getHotels = async () => {
  const res = await axios.get(API);
  return res.data;
};

// Add Hotel
export const addHotel = async (hotel) => {
  const res = await axios.post(API, hotel);
  return res.data;
};

// Update Hotel
export const updateHotel = async (id, hotel) => {
  const res = await axios.put(`${API}/${id}`, hotel);
  return res.data;
};

// Delete Hotel
export const deleteHotel = async (id) => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};