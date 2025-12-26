import {useSearchParams} from "react-router";
import {parseGenres} from "../utils/helper.ts";

export const useGenresFilter = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const selectedGenres = parseGenres(searchParams);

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