 import axios from "axios";

 const API = "https://royalstay-backend-bgnz.onrender.com/api/hotels";

export const getBestTime = async () => {
  const response = await axios.get(API);
 return response.data;
 }