import axios from "axios";

const API = "http://localhost:5000/api/hotels";

export const getHotels = async () => {
  const response = await axios.get(API);
  return response.data;
};

export const getHotelById = async (id) => {
  const response = await axios.get(`${API}/${id}`);
  return response.data;
};