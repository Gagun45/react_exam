import type {FC} from "react";
import type {IGenre} from "../../../models/genre/IGenre.ts";

type Props = {
    genre: IGenre;
    onToggle: (genreId: number) => void;
    active: boolean;
};
export const GenreBadge:FC<Props> = ({genre,active,onToggle}) => {
    return (
        <button
            onClick={()=>onToggle(genre.id)}
            className={`px-3 py-1 rounded ${active ? 'bg-white text-sky-700' : 'bg-sky-500 text-white'}`}
        >
            {genre.name}
        </button>
    );
};