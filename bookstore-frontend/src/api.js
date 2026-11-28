import axios from "axios";

export const api = axios.create({ baseURL: "http://localhost:8080/api" });

export const errMsg = (err) =>
  err.response?.data?.message || "Something went wrong";