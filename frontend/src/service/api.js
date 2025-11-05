import axiosClient from "../lib/axiosClient";

export const registerUser = (data) => axiosClient.post("/users/register", data);
export const loginUser = (data) => axiosClient.post("/users/login", data);
export const fetchProfile = () => axiosClient.get("/users/profile");
