import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {moviesService} from "../../api/api.service.ts";

export const useGetMoviesWithSearchQuery = ({page, query}: { page: number, query: string }) => {

    const trimmedQuery = query.trim();
    const hasQuery = trimmedQuery.length > 0;

    // different routes depending on query existence
    return useQuery({
        queryKey: hasQuery
            ? ['movies', 'search', {page, query: trimmedQuery}]
            : ['movies', 'discover', {page, genres:[]}],
        queryFn: () =>
            hasQuery
                ? moviesService.getMoviesWithSearchQuery(page, query)
                : moviesService.getMoviesWithGenres(page, []),
        placeholderData: keepPreviousData,
    })
}