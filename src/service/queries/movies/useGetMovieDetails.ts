import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMovieDetails = (movieId: number) => {
    return useQuery({
        queryKey: ['movies','details', movieId],
        queryFn: ()=>moviesService.getMovieDetails(movieId),
        placeholderData: keepPreviousData
    })
}