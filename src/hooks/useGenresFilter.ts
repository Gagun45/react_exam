import {useSearchParams} from "react-router";

export const useGenresFilter = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    //genres url param convert to array w/o duplicates and w ids > 0
    const selectedGenres = Array.from(new Set(searchParams
        .get('genres')
        ?.split(',')
        .map(Number)
        .filter(id => Number.isInteger(id)&&id>0) ?? []));


    const toggleGenre = (genreId: number) => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)
            if (selectedGenres.includes(genreId)) {
                selectedGenres.filter(id => id !== genreId);
            } else {
                selectedGenres.push(genreId);
            }
            if (selectedGenres.length === 0) {
                params.delete('genres')
            } else {
                params.set('genres', [...selectedGenres].join(","))
            }
            params.delete('page')
            return params
        })
    }
    return {selectedGenres, toggleGenre}
}