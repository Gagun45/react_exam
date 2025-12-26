import {Pagination} from "../../pagination/Pagination.tsx";
import type {FC} from "react";
import type {IMovie} from "../../../models/movie/IMovie.ts";
import {MoviesList} from "../movies-list/MoviesList.tsx";
import {useLocation, useSearchParams} from "react-router";

type Props = {
    movies: IMovie[]
    totalPages: number;
    setPage: (page: number) => void;
    currentPage: number;
    totalResults: number;
    isLoading?: boolean;
}

export const MoviesContainerWithPagination: FC<Props> =
    ({movies, totalPages, totalResults, setPage, currentPage, isLoading}) => {

        const location = useLocation()
        const [searchParams] = useSearchParams()
        const isSearchPage = location.pathname.startsWith('/search')
        const query = searchParams.get('q')?.trim()

        return (
            <div className="bg-slate-900 rounded-md p-6">

                {/* Movies header */}

                <p className="mb-4 text-slate-200 font-medium">
                    {isSearchPage && query ? `Results for '${query}' found: ` : 'Results found: '}
                    {totalResults}
                </p>

                {/* Movies list */}
                <div className={'relative'}>
                    {isLoading && (
                        <div
                            className="absolute inset-0 opacity-45 z-10 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                            <div className="text-white font-bold text-lg animate-pulse">
                                Loading...
                            </div>
                        </div>
                    )}
                    <MoviesList movies={movies}/>
                </div>

                {/* Pagination */}
                <div className="mt-6">
                    <Pagination
                        page={currentPage}
                        totalPages={totalPages}
                        onPageChange={setPage}
                    />
                </div>
            </div>
        );
    };