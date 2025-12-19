import {useGetMovies} from "../../../service/queries/movies/useGetMovies.ts";
import {MoviesList} from "../movies-list/MoviesList.tsx";
import {Pagination} from "../../pagination/Pagination.tsx";
import {useSearchParams} from "react-router";

export const Movies = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get("page")) || 1

    const {data, isLoading, isFetching, isError, error} = useGetMovies(page);

    if (isLoading) return <div>Loading...</div>
    if (isError||!data) {
        console.log(error);
        return <div>Something went wrong</div>
    }

    const {results, total_pages} = data

    const setPage = (newPage: number) => {
        setSearchParams({page: newPage.toString()})
    }
    return (
        <div>
            movies component

            <MoviesList movies={results}/>
            {isFetching && <p className='bg-slate-900 text-red-400'>LOADING NEW PAGE</p>}
            <Pagination
                page={page}
                totalPages={total_pages}
                onPrev={() => setPage(Math.max(1, page - 1))}
                onNext={() => setPage(Math.min(total_pages, page + 1))
                }/>
        </div>
    );
};