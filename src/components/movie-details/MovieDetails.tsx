import type {FC} from "react";
import {useGetMovieDetails} from "../../service/queries/movies/useGetMovieDetails.ts";
import {PosterPreview} from "../movies/movies-list/list-card/poster/PosterPreview.tsx";
import {MovieDetailsGenreBadge} from "./details-genre-badge/MovieDetailsGenreBadge.tsx";

type Props = { id: number };
export const MovieDetails: FC<Props> = ({id}) => {
    const {data: movie, isLoading} = useGetMovieDetails(id)
    if (isLoading) return <p>Loading...</p>
    if (!movie) return <p>No movie found</p>
    const {title, poster_path, vote_average, overview, genres, release_date} = movie
    return (
        <>
            <h1 className={'text-center mb-0'}>{title}</h1>
            <p className={'text-base text-center mb-4'}>({vote_average.toFixed(2)})</p>
            <PosterPreview className={'size-96 mx-auto'} posterPath={poster_path} title={title}/>

            <div className={'space-y-4'}>

                <span className={'font-bold'}>Overview</span>
                <p>{overview}</p>

                <span className={'font-bold'}>Genres</span>
                <ul className={'flex flex-wrap gap-2'}>
                    {genres.map(genre => <MovieDetailsGenreBadge key={genre.id} genreName={genre.name}/>)}
                </ul>
                <span className={'font-bold'}>Release date: <span className={'font-normal'}>{release_date}</span></span>
            </div>
        </>
    );
};