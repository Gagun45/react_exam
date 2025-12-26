import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMoviesWithSearchQuery = ({page, query}: { page: number, query: string }) => {

    const hasQuery = query.trim().length > 0;

    return useQuery({
        queryKey: hasQuery ?
            ['movies', 'search', page, query] : ['movies', 'discover', page, []],
        queryFn: () =>
            hasQuery ? moviesService.getMoviesWithSearchQuery(page, query) :
                moviesService.getMoviesWithEmptySearchQuery(page),
        placeholderData: keepPreviousData,
    })
}