import {MoviesContainerWithPagination} from "../components/movies/movies-container/Movies.tsx";
import {useGetMovies} from "../service/queries/movies/useGetMovies.ts";
import {usePagination} from "../hooks/usePagination.tsx";
import {GenresFilter} from "../components/genres/GenresFilter.tsx";

export const GenresPage = () => {
    const {setPage,currentPage} = usePagination()

    const {data, isLoading, isError, error} = useGetMovies(currentPage);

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