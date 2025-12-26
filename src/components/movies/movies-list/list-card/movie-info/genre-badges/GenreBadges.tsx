import type {FC} from "react";
import {useGetGenres} from "../../../../../../service/queries/genres/useGetGenres.ts";
import {useGenresFilter} from "../../../../../../hooks/useGenresFilter.ts";

type Props = {
    genreIds: number[];
};
export const GenreBadges:FC<Props> = ({genreIds}) => {
    const {data: genres} = useGetGenres()
    const {selectedGenres} = useGenresFilter()
    if (!genres) return null
    return (
        <ul className={'flex flex-wrap gap-1'}>
            {genreIds.map(id=>{
                const genre = genres.find(g=>g.id===id)
                if (!genre) return null
                const isActive = selectedGenres.includes(genre.id)
                return (
                    <li key={id} className={`${isActive&&'bg-sky-700'} px-2 py-0.5 text-xs border rounded`}>
                        {genre.name}
                    </li>
                )
            })}
        </ul>
    );
};