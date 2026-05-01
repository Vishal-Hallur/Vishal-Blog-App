import axios from "axios";

const API = axios.create({
  baseURL: "https://blog-backend-v8bf.onrender.com"
});

export default API;