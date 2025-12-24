import {MoviesWithGenres} from "../components/movies/genre-movies/MoviesWithGenres.tsx";

export const GenresPage = () => {
    return (
        <section className="relative px-6 py-8">
            <h1 className="mb-6 text-2xl font-bold text-white">Genres</h1>
            <MoviesWithGenres />
        </section>
    );
};