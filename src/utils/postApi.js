// src/utils/postApi.js
import axios from "axios";

const baseURL = "http://localhost:5000/api/post";

const postApi = axios.create({ baseURL });

postApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (!config.headers) config.headers = {};

  // If token exists, attach it; otherwise just continue without blocking
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.log("no token found — continuing without Authorization header");
  }

  return config;
}, (error) => {
  return Promise.reject(error);
});

export default postApi;
