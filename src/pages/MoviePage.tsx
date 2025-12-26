import {Movie} from "../components/movie/Movie.tsx";
import {useParams} from "react-router";

export const MoviePage = () => {
    const {id} = useParams()
    const movieId = Number(id)
    if (isNaN(movieId)) return (
        <section>
            <p>Invalid movie ID
            </p>
        </section>
    )
    return (
        <section>
            <Movie id={movieId}/>
        </section>
    );
};