import {useGetGenres} from "../../service/queries/genres/useGetGenres.ts";
import {useGenresFilter} from "../../hooks/useGenresFilter.ts";
import {GenreFilterBadge} from "./genre-badge/GenreFilterBadge.tsx";

export const GenresFilterComponent = () => {
    const {data:genres, isLoading} = useGetGenres()
    const {clearGenres} = useGenresFilter()
    if (isLoading) return <div>Loading genres...</div>
    if (!genres) return <div>Failed to load genres</div>
    return (
        <div className="flex flex-wrap items-center gap-2 bg-slate-800 p-4 rounded-md">
            {genres.map(genre => (
                <GenreFilterBadge
                    key={genre.id}
                    genre={genre}
                />
            ))}
            <button
                onClick={clearGenres}
                className="ml-auto px-3 py-1 rounded bg-red-500 text-white text-sm font-medium hover:bg-red-400 transition"
            >
                Clear all
            </button>
        </div>
    );
};