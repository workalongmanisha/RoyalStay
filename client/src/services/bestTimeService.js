import axios from "axios";

const API = "https://royalstay-backend-bgnz.onrender.com/api/bestTime";

export const getBestTime = async () => {
  const response = await axios.get(API);
  return response.data;
};