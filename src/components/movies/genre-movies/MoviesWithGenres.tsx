import {MoviesContainerWithPagination} from "../movies-with-pagination/Movies.tsx";
import {useGetMoviesWithGenres} from "../../../service/queries/movies/useGetMoviesWithGenres.ts";
import {usePagination} from "../../../hooks/usePagination.ts";
import {useGenresFilter} from "../../../hooks/useGenresFilter.ts";
import {GenresFilterComponent} from "../../genres/genres-filter/GenresFilterComponent.tsx";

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
    const isEmpty = results.length === 0;
    return (
        <>

            {isFetching && <div className={'inset-0 size-full bg-amber-500'}>Loading...</div>}
            <GenresFilterComponent/>
            {isEmpty ? <p>No movies match selected genres</p> :
                <MoviesContainerWithPagination totalResults={total_results} movies={results} setPage={setPage}
                                               currentPage={currentPage}
                                               totalPages={total_pages}/>}

        </>
    );
};