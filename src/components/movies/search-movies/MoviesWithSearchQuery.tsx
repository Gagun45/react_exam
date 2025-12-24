import {MoviesContainerWithPagination} from "../movies-with-pagination/Movies.tsx";
import {usePagination} from "../../../hooks/usePagination.ts";
import {useSearchParams} from "react-router";
import {useGetMoviesWithSearchQuery} from "../../../service/queries/movies/useGetMoviesWithSearchQuery.ts";

export const MoviesWithSearchQuery = () => {
    const {setPage, currentPage} = usePagination()
    const [searchParams] = useSearchParams()
    const query = searchParams.get("q") ?? '';


    //
    const {data, isLoading, isFetching, isError, error} = useGetMoviesWithSearchQuery({
        page: currentPage,
        query,
        enabled: !!query
    });
    if (!query) return <div>enter a seatch query</div>

    if (isLoading) return <div>Loading...</div>
    if (isError || !data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages} = data
    return (
        <>

            MoviesWithSearchQuery
            {isFetching && <div className={'inset-0 size-full bg-amber-500'}>Loading...</div>}
            <MoviesContainerWithPagination movies={results} setPage={setPage} currentPage={currentPage}
                                           totalPages={total_pages}/>
        </>
    );
};