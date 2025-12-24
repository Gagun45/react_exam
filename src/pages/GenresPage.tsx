import {MoviesContainerWithPagination} from "../components/movies/movies-container/Movies.tsx";
import {usePagination} from "../hooks/usePagination.tsx";
import {GenresComponent} from "../components/genres/genres-component/GenresComponent.tsx";
import {useGenresFilter} from "../hooks/useGenresFilter.ts";
import {useGetMoviesWithGenres} from "../service/queries/movies/useGetMovies.ts";

export const GenresPage = () => {
    const {setPage,currentPage} = usePagination()
    const {selectedGenres} = useGenresFilter()

    const {data, isLoading, isFetching, isError, error} = useGetMoviesWithGenres({page: currentPage, genres: selectedGenres});

    if (isLoading) return <div>Loading...</div>
    if (isError || !data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages} = data

    return (
        <section className={'relative'}>
            {isFetching && <div className={'inset-0 size-full bg-amber-500'}>Loading...</div> }
            <h1>Genres Page</h1>
            <GenresComponent/>
            <MoviesContainerWithPagination movies={results} setPage={setPage} currentPage={currentPage} totalPages={total_pages}/>
        </section>
    );
};