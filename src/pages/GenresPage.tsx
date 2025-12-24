import {MoviesContainerWithPagination} from "../components/movies/movies-container/Movies.tsx";
import {useGetMovies} from "../service/queries/movies/useGetMovies.ts";
import {usePagination} from "../hooks/usePagination.tsx";
import {GenresFilter} from "../components/genres/GenresFilter.tsx";
import {useGenresFilter} from "../hooks/useGenresFilter.ts";

export const GenresPage = () => {
    const {setPage,currentPage} = usePagination()
    const {selectedGenres} = useGenresFilter()
    console.log(selectedGenres);

    const {data, isLoading, isError, error} = useGetMovies({page: currentPage, genres: selectedGenres});

    if (isLoading) return <div>Loading...</div>
    if (isError || !data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages} = data

    return (
        <section>
            <h1>Genres Page</h1>
            <GenresFilter/>
            <MoviesContainerWithPagination movies={results} setPage={setPage} currentPage={currentPage} totalPages={total_pages}/>
        </section>
    );
};