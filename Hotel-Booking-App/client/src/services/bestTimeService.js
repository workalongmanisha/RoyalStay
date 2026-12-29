import axios from "axios";

const API = "http://localhost:3000/bestTime";

export const getBestTime = async () => {
  const response = await axios.get(API);
  return response.data;
};