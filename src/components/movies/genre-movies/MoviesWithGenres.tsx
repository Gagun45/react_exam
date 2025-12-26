import {MoviesContainerWithPagination} from "../movies-with-pagination/MoviesContainerWithPagination.tsx";
import {useGetMoviesWithGenres} from "../../../service/queries/movies/useGetMoviesWithGenres.ts";
import {usePagination} from "../../../hooks/usePagination.ts";
import {useGenresFilter} from "../../../hooks/useGenresFilter.ts";
import {GenresFilterComponent} from "../../genres-filter/GenresFilterComponent.tsx";

export const MoviesWithGenres = () => {
    const {setPage, currentPage} = usePagination()
    const {selectedGenres} = useGenresFilter()

    const {data, isLoading, isFetching, isError, error} = useGetMoviesWithGenres({
        page: currentPage,
        genres: selectedGenres
    });

    if (isLoading) return <div>Loading...</div>
    if (isError || !data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages, total_results} = data
    return (
        <>
            {/* Genre filters */}
            <div className="mb-4">
                <GenresFilterComponent/>
            </div>

            <MoviesContainerWithPagination
                isLoading={isFetching}
                totalResults={total_results}
                movies={results}
                setPage={setPage}
                currentPage={currentPage}
                totalPages={total_pages}
            />
        </>

    );
};