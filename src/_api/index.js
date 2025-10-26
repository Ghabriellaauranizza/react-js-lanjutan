import axios from "axios";

// base URL
const url = "http://127.0.0.1:8000";

// axios instance untuk API
export const API = axios.create({
  baseURL: `${url}/api`,
});

// URL storage untuk menampilkan cover buku
export const bookImageStorage = `${url}/storage`;
