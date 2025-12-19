import type {FC} from "react";
import type {IMovie} from "../../../../models/movies/IMovie.ts";

type Props = { movie: IMovie };
export const MoviesListCard: FC<Props> = ({movie}) => {
    return (
        <li>{movie.id} - {movie.title}</li>
    );
};