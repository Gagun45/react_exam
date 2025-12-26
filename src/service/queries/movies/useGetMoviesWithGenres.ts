import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMoviesWithGenres = ({page, genres}: {page: number, genres: number[]}) => {
    return useQuery({
        queryKey: ['movies','discover', {page, genres}],
        queryFn: ()=>moviesService.getMoviesWithGenres(page, genres),
        placeholderData: keepPreviousData
    })
}