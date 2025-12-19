import {useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMovies = () => {
    return useQuery({
        queryKey: ['movies'], queryFn: moviesService.getMovies
    })
}