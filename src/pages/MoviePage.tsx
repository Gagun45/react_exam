import {MovieDetails} from "../components/movie-details/MovieDetails.tsx";
import {useParams} from "react-router";

export const MoviePage = () => {
    const {id} = useParams()
    if (!id) return <section>Enter movie id</section>
    const movieId = Number(id)
    if (isNaN(movieId)) return <section>Invalid movie ID</section>;
    return (
        <section>
            <MovieDetails id={movieId}/>
        </section>
    );
};