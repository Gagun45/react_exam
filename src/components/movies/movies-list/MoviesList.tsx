import type {FC} from "react";
import type {IMovie} from "../../../models/movies/IMovie.ts";
import {MoviesListCard} from "./list-card/MoviesListCard.tsx";

type Props = { movies: IMovie[] };
export const MoviesList:FC<Props> = ({movies}) => {
    return (
        <ul>
            {movies.map(movie=><MoviesListCard key={movie.id} movie={movie}/>)}
        </ul>
    );
};