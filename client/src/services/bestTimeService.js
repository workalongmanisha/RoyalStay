 import axios from "axios";

 const API = "http://localhost:5000/api/bestTime";

export const getBestTime = async () => {
  const response = await axios.get(API);
 return response.data;
 }