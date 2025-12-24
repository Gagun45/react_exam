import {MoviesWithGenres} from "../components/movies/genre-movies/MoviesWithGenres.tsx";

export const GenresPage = () => {
    return (
        <section className={'relative'}>
            <h1>Genres Page</h1>
            <MoviesWithGenres/>
        </section>
    );
};