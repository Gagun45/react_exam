import axios from "axios";

const baseURL = "https://api.themoviedb.org/3";

const BEARER_TOKEN = import.meta.env.VITE_BEARER_TOKEN

export const axiosInstance = axios.create({
    baseURL,
    headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
    }
})