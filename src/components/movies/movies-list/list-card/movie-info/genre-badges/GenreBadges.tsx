import type {FC} from "react";
import {useGetGenres} from "../../../../../../service/queries/genres/useGetGenres.ts";

type Props = { genreIds: number[] };
export const GenreBadges:FC<Props> = ({genreIds}) => {
    const {data: genres} = useGetGenres()
    if (!genres) return null
    return (
        <ul className={'flex flex-wrap gap-1'}>
            {genreIds.map(id=>{
                const genre = genres.find(g=>g.id===id)
                if (!genre) return null
                return (
                    <li key={id} className={'px-2 py-0.5 text-xs border rounded'}>
                        {genre.name}
                    </li>
                )
            })}
        </ul>
    );
};