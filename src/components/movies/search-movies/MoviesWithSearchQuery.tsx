import {MoviesContainerWithPagination} from "../movies-with-pagination/Movies.tsx";
import {usePagination} from "../../../hooks/usePagination.ts";
import {useSearchParams} from "react-router";
import {useGetMoviesWithSearchQuery} from "../../../service/queries/movies/useGetMoviesWithSearchQuery.ts";

export const MoviesWithSearchQuery = () => {
    const {setPage, currentPage} = usePagination()
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q") ?? '';

    const {data, isLoading, isFetching, isError, error} = useGetMoviesWithSearchQuery({
        page: currentPage,
        query,
    });

    if (isLoading) return <div>Loading...</div>
    if (isError || !data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages, total_results} = data
    const isEmpty = results.length === 0;
    return (
        <>
            <p>Total results: {total_results}</p>
            MoviesWithSearchQuery
            {isFetching && <div className={'inset-0 size-full bg-amber-500'}>Loading...</div>}
            {isEmpty ? <p>No movies include <span className={'italic font-semibold'}>{query}</span> in title</p>:<MoviesContainerWithPagination movies={results} totalResults={total_results} setPage={setPage}
                                            currentPage={currentPage}
                                            totalPages={total_pages}/>}
        </>
    );
};