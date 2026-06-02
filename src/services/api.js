import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.DEV
    ? "/api"
    : "https://company-shaping-explode.ngrok-free.dev",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;