import type {FC} from "react";
import type {IGenre} from "../../../models/genre/IGenre.ts";
import {useGenresFilter} from "../../../hooks/useGenresFilter.ts";

type Props = {
    genre: IGenre;

};
export const GenreFilterBadge: FC<Props> = ({genre}) => {
    const {selectedGenres, toggleGenre} = useGenresFilter()
    const onToggle = () => {
        toggleGenre(genre.id)
    }
    const isActive = selectedGenres.includes(genre.id)
    return (
        <button
            onClick={onToggle}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200
    ${isActive ? 'bg-white text-sky-700' : 'bg-sky-800 text-white hover:bg-sky-600'}`}
        >
            {genre.name}
        </button>
    );
};