import axios from "axios";

const api = axios.create({
  baseURL: "https://hrms-assessment-backend.onrender.com/api/"
});

export default api;
