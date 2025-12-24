import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMoviesWithSearchQuery = ({page, query, enabled = true}: {page: number, query: string, enabled?: boolean}) => {
    return useQuery({
        queryKey: ['movies', page, query],
        queryFn: ()=>moviesService.getMoviesWithSearchQuery(page, query),
        placeholderData: keepPreviousData,
        enabled,
    })
}