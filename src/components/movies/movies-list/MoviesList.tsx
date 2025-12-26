import type {FC} from "react";
import type {IMovie} from "../../../models/movie/IMovie.ts";
import {MoviesListCard} from "./list-card/MoviesListCard.tsx";

type Props = { movies: IMovie[] };
export const MoviesList:FC<Props> = ({movies}) => {
    return (
        <ul className={'flex flex-wrap gap-4'}>
            {movies.map(movie=><MoviesListCard key={movie.id} movie={movie}/>)}
        </ul>
    );
};