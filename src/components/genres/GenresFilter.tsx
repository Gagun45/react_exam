import {useGetGenres} from "../../service/queries/genres/useGetGenres.ts";
import {useGenresFilter} from "../../hooks/useGenresFilter.ts";

export const GenresFilter = () => {
    const {data:genres} = useGetGenres()
    const {selectedGenres,toggleGenre} = useGenresFilter()
    if (!genres) return null
    return (
        <div className="bg-sky-700">
            {genres.map(genre => {
                const active = selectedGenres.includes(genre.id)
                    return (<button className={`px-3 py-1 rounded 
              ${active ? 'bg-white text-sky-700' : 'bg-sky-500 text-white'}
            `} onClick={()=>toggleGenre(genre.id)} key={genre.id}>{genre.name}</button>)
            })}
            genres filter
        </div>
    );
};