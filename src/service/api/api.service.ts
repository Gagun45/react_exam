import type {IGetMoviesResponse} from "../../models/api-response/IGetMoviesResponseModel.ts";
import {axiosInstance} from "../axios/axios.ts";

export const moviesService = {
    getMovies: async (): Promise<IGetMoviesResponse> => {
        const res = await axiosInstance.get<IGetMoviesResponse>('/movie/popular');
        return res.data

    }
}