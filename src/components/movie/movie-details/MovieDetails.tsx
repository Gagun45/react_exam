import type {FC} from "react";
import {PosterPreview} from "../../movies/movies-list/list-card/poster/PosterPreview.tsx";
import {MovieDetailsGenreBadge} from "../details-genre-badge/MovieDetailsGenreBadge.tsx";
import type {IMovieWithDetails} from "../../../models/movie/IMovieDetails.ts";

type Props = { movie: IMovieWithDetails };
export const MovieDetails:FC<Props> = ({movie}) => {
    const {title, vote_average, poster_path, overview, genres, release_date, original_language, original_title} = movie
    return (
        <>
            <h1 className={'text-center mb-0'}>{title}</h1>
            <p className={'text-base text-center'}>({vote_average.toFixed(2)})</p>
            <PosterPreview className={'size-128 mx-auto my-8'} posterPath={poster_path} title={title}/>

            <div className={'space-y-4'}>
                <p>Original language: <span className={'font-bold'}>{original_language.toUpperCase()}</span></p>
                <p>Original title: <span className={'font-bold'}>{original_title.toUpperCase()}</span></p>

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