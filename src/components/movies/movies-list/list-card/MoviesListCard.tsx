import {type FC} from "react";
import type {IMovie} from "../../../../models/movie/IMovie.ts";
import {PosterPreview} from "./poster/PosterPreview.tsx";
import {StarsRating} from "./stars-rating/StarsRating.tsx";
import {MovieInfo} from "./movie-info/MovieInfo.tsx";

type Props = { movie: IMovie };
export const MoviesListCard: FC<Props> = ({movie}) => {
    const {poster_path, vote_average, title, overview, genre_ids} = movie
    return (
        <li className={'flex flex-col w-48 border border-white text-white rounded-md p-2'}>
            <PosterPreview posterPath={poster_path} title={title}/>
            <StarsRating voteAverage={vote_average}/>
            <MovieInfo title={title} overview={overview} genreIds={genre_ids}/>
        </li>
    );
};