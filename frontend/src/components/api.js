import axios from "axios";

const API = axios.create({
  baseURL: "https://find-it-lost-and-found-portal-m6zq.vercel.app/",
});

export default API;
