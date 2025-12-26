import {useSearchParams} from "react-router";

export const useGenresFilter = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const rawIds = searchParams.get('genres')?.split(',') || []
    //genres-filter url param convert to array w/o duplicates and including only integer id>0
    const selectedGenres = Array.from(new Set(
        rawIds
        .map(Number)
        .filter(id => Number.isInteger(id) && id > 0) ?? []));


    const toggleGenre = (genreId: number) => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)
            const nextGenres = selectedGenres.includes(genreId)
                ? selectedGenres.filter(id => id !== genreId)
                : [...selectedGenres, genreId];

            if (nextGenres.length === 0) {
                params.delete('genres')
            } else {
                params.set('genres', nextGenres.join(","))
            }
            params.delete('page')
            return params
        })
    }
    const clearGenres = () => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)
            params.delete('genres')
            params.delete('page')
            return params
        })
    }
    return {selectedGenres, toggleGenre, clearGenres}
}