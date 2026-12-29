import axios from "axios";

const API = "http://localhost:3000/users";

export const registerUser = async (user) => {
  const response = await axios.post(API, user);
  return response.data;
};

export const loginUser = async (email, password) => {
  const response = await axios.get(
    `${API}?email=${email}&password=${password}`
  );

  return response.data;
};