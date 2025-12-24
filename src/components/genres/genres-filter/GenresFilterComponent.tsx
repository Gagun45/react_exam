import {useGetGenres} from "../../../service/queries/genres/useGetGenres.ts";
import {useGenresFilter} from "../../../hooks/useGenresFilter.ts";
import {GenreBadge} from "../genre-badge/GenreBadge.tsx";

export const GenresFilterComponent = () => {
    const {data:genres} = useGetGenres()
    const {selectedGenres,toggleGenre, clearGenres} = useGenresFilter()
    if (!genres) return null
    return (
        <div className="flex flex-wrap items-center gap-2 bg-sky-700 p-4 rounded-md">
            {genres.map(genre => (
                <GenreBadge
                    key={genre.id}
                    genre={genre}
                    active={selectedGenres.includes(genre.id)}
                    onToggle={toggleGenre}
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