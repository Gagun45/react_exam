import {MoviesWithSearchQuery} from "../components/movies/search-movies/MoviesWithSearchQuery.tsx";

export const SearchPage = () => {
    return (
        <section className={'relative'}>
            <h1>Search Page</h1>
            <MoviesWithSearchQuery/>
        </section>
    );
};