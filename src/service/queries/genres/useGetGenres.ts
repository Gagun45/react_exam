import {useQuery} from "@tanstack/react-query";
import {genresService} from "../../api/api.service.ts";

export const useGetGenres = () => {
    return useQuery({
        queryKey: ['genres'],
        queryFn: ()=>genresService.getGenres(),
        staleTime: Infinity,
    })
}