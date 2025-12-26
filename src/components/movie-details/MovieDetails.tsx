import type {FC} from "react";
import {useGetMovieDetails} from "../../service/queries/movies/useGetMovieDetails.ts";
import {PosterPreview} from "../movies/movies-list/list-card/poster/PosterPreview.tsx";

type Props = { id: number };
export const MovieDetails:FC<Props> = ({id}) => {
    const {data: movie, isLoading} = useGetMovieDetails(id)
    if (isLoading) return <p>Loading...</p>
    if (!movie) return <p>Something went wrong</p>
    const {title, poster_path} = movie
    return (
        <div>
            <h2>{title}</h2>
            <PosterPreview className={'size-96'} posterPath={poster_path} title={title}/>

        </div>
    );
};