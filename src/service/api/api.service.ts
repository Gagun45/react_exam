import {axiosInstance} from "../axios/axios.ts";
import type {IMoviesResponse} from "../../models/api-response/IMoviesResponse.ts";
import type {IGenresResponse} from "../../models/api-response/IGenresResponse.ts";
import type {IGenre} from "../../models/genre/IGenre.ts";
import {baseUrls} from "../../constants/baseUrls.ts";
import type {IMovieDetails} from "../../models/movie/IMovieDetails.ts";

export const moviesService = {
    getMoviesWithGenres: async (page: number, genres: number[]): Promise<IMoviesResponse> => {
        const params = new URLSearchParams({
            page: page.toString(),
        });
        if (genres.length > 0) {
            params.set('with_genres', genres.join(','))
        }
        const res = await axiosInstance.get<IMoviesResponse>(baseUrls.movies.discover, {params});
        return res.data
    },
    getMoviesWithSearchQuery: async (page: number, query: string): Promise<IMoviesResponse> => {
        const params = new URLSearchParams({
            page: page.toString(),
            query,
        })
        const res = await axiosInstance.get<IMoviesResponse>(baseUrls.movies.search, {params});
        return res.data
    },
    getMoviesWithEmptySearchQuery: async (page: number): Promise<IMoviesResponse> => {
        const params = new URLSearchParams({
            page: page.toString(),
        })
        const res = await axiosInstance.get<IMoviesResponse>(baseUrls.movies.discover, {params});
        return res.data
    },
    getMovieDetails: async (movieId: number): Promise<IMovieDetails> => {
        const res = await axiosInstance.get<IMovieDetails>(baseUrls.movies.movieDetails+'/'+movieId);
        return res.data
    }
}

export const genresService = {
    getGenres: async (): Promise<IGenre[]> => {
        const res = await axiosInstance.get<IGenresResponse>(baseUrls.genres.genresList)
        return res.data.genres
    }
}