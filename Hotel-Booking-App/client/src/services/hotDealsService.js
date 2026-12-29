import axios from "axios";

const API = "http://localhost:3000/hotDeals";

export const getHotDeals = async () => {
  const response = await axios.get(API);
  return response.data;
};