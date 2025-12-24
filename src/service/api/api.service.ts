import {axiosInstance} from "../axios/axios.ts";
import type {IMoviesResponse} from "../../models/api-response/IMoviesResponse.ts";

export const moviesService = {
    getMoviesWithGenres: async (page:number): Promise<IMoviesResponse> => {
        const res = await axiosInstance.get<IMoviesResponse>('/discover/movie', {params: {page}});
        return res.data
    }
}