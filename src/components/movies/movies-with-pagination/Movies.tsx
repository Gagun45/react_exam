import {Pagination} from "../../pagination/Pagination.tsx";
import type {FC} from "react";
import type {IMovie} from "../../../models/movie/IMovie.ts";
import {MoviesList} from "../movies-list/MoviesList.tsx";

type Props = {
    movies: IMovie[]
    totalPages: number;
    setPage: (page: number) => void;
    currentPage: number;
    totalResults: number
}

export const MoviesContainerWithPagination:FC<Props> = ({ movies,totalPages, totalResults,setPage, currentPage}) => {

    return (
        <div>
            movies component
            <p>Total results: {totalResults}</p>
            <MoviesList movies={movies}/>
            {/*{isFetching && <p className='bg-slate-900 text-red-400'>LOADING NEW PAGE</p>}*/}
            <Pagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        </div>
    );
};