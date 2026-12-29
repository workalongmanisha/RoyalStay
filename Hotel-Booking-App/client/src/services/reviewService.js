import axios from "axios";

const API = "https://dummyjson.com/comments";

export const getReviews = async () => {
  const response = await axios.get(API);
  return response.data.comments;
};