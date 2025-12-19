import {useGetMovies} from "../../../service/queries/movies/useGetMovies.ts";
import {MoviesList} from "../movies-list/MoviesList.tsx";

export const Movies = () => {
    const {data, isLoading} = useGetMovies();
    if (isLoading) return <div>Loading...</div>
    if (!data) return <div>No data</div>
    return (
        <div>
            movies component
            <MoviesList movies={data.results}/>
        </div>
    );
};