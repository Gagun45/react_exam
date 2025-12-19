import axios from "axios";

const baseURL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_API_KEY

export const axiosInstance = axios.create({
    baseURL,
    params: {
        api_key: API_KEY,
    }
})