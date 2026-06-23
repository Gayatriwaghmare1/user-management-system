import axios from "axios";

const BASE_URL = "https://dummyjson.com/users";

// Get All Users
export const getUsers = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

// Get Single User
export const getUserById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

// Add User
export const addUser = async (userData) => {
  const response = await axios.post(`${BASE_URL}/add`, userData);
  return response.data;
};

// Update User
export const updateUser = async (id, userData) => {
  const response = await axios.put(`${BASE_URL}/${id}`, userData);
  return response.data;
};

// Delete User
export const deleteUser = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};