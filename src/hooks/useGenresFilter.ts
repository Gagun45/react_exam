import {useSearchParams} from "react-router";

export const useGenresFilter = () => {
    console.log('genresfilter');
    const [searchParams, setSearchParams] = useSearchParams();
    const selectedGenres = searchParams
        .get('genres')
        ?.split(',')
        .map(Number)
        .filter(id => Number.isInteger(id)) ?? [];
    const toggleGenre = (genreId: number) => {
        setSearchParams(prev=>{
            const params = new URLSearchParams(prev)
            const set = new Set(selectedGenres)
            if (set.has(genreId)) {
                set.delete(genreId)
            } else {
                set.add(genreId)
            }
            if (set.size===0) {
                params.delete('genres')
            } else {
                params.set('genres', [...set].join(","))
            }
            params.delete('page')
            return params
        })
    }
    return {selectedGenres, toggleGenre}
}