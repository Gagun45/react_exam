import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMovies = (page:number) => {
    return useQuery({
        queryKey: ['movies', page],
        queryFn: ()=>moviesService.getMoviesWithGenres(page),
        placeholderData: keepPreviousData
    })
}