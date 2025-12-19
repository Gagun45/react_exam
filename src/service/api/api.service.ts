import type {IGetMoviesResponse} from "../../models/api-response/IGetMoviesResponseModel.ts";
import {axiosInstance} from "../axios/axios.ts";

export const moviesService = {
    getMovies: async (page:number): Promise<IGetMoviesResponse> => {
        const res = await axiosInstance.get<IGetMoviesResponse>('/movie/popular', {params: {page}});
        return res.data
    }
}