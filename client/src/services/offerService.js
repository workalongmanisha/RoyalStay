import axios from "axios";

const API = "http://localhost:3000/offers";

export const getOffers = async () => {
  const response = await axios.get(API);
  return response.data;
};