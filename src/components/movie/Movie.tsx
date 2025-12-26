import type {FC} from "react";
import {useGetMovieDetails} from "../../service/queries/movies/useGetMovieDetails.ts";
import {MovieDetails} from "./movie-details/MovieDetails.tsx";

type Props = { id: number };
export const Movie: FC<Props> = ({id}) => {
    const {data: movie, isLoading} = useGetMovieDetails(id)
    if (isLoading) return <p>Loading...</p>
    if (!movie) return <p>No movie found</p>
    return (
        <MovieDetails movie={movie}/>
    );
};