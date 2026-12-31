
import axios from "axios";

const API = "https://royalstay-backend-bgnz.onrender.com/api/bookings";

export const getBookings = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const getBookingById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};

export const createBooking = async (booking) => {
  const response = await axios.post(API, booking);
  return response.data;
};

export const updateBooking = async (id, booking) => {
  const response = await axios.put(`${API}/${id}`, booking);
  return response.data;
};

export const deleteBooking = async (id) => {
  const response = await axios.delete(`${API}/${id}`);
  return response.data;
};
