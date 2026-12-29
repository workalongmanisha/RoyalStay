import axios from "axios";

const API = "http://localhost:3000/rooms";

export const getRooms = async () => {
  const response = await axios.get(API);
  return response.data;
};