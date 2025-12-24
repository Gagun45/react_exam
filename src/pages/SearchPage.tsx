import {MoviesWithSearchQuery} from "../components/movies/search-movies/MoviesWithSearchQuery.tsx";

export const SearchPage = () => {
    return (
        <section>
            <h1>Search by title</h1>
            <MoviesWithSearchQuery />
        </section>
    );
};