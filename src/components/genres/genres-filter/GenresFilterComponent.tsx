import {useGetGenres} from "../../../service/queries/genres/useGetGenres.ts";
import {useGenresFilter} from "../../../hooks/useGenresFilter.ts";
import {GenreBadge} from "../genre-badge/GenreBadge.tsx";

export const GenresFilterComponent = () => {
    const {data:genres} = useGetGenres()
    const {selectedGenres,toggleGenre, clearGenres} = useGenresFilter()
    if (!genres) return null
    return (
        <div className="bg-sky-700">
            {genres.map(genre =>
                <GenreBadge
                    key={genre.id}
                    genre={genre}
                    active={selectedGenres.includes(genre.id)}
                    onToggle={toggleGenre}
                />
            )}
            <button onClick={clearGenres}>Clear all</button>
        </div>
    );
};