import axios from "axios";

const BASE_URL = "http://localhost:5000";

// GET USERS

export const getUsers = () => {
  return axios.get(`${BASE_URL}/users`);
};

// ADD USER

export const addUser = (userData) => {
  return axios.post(`${BASE_URL}/users`, userData);
};

// DELETE USER

export const deleteUser = (id) => {
  return axios.delete(`${BASE_URL}/users/${id}`);
};

// UPDATE USER

export const updateUser = (id, userData) => {
  return axios.put(`${BASE_URL}/users/${id}`, userData);
};

// GET PRODUCTS

export const getProducts = () => {
  return axios.get(`${BASE_URL}/products`);
};