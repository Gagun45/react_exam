//return array of positive integers only
export const parseGenres = (params: URLSearchParams):number[] =>
    Array.from(
        new Set(
            (params.get('genres')??'')
                .split(',')
                .map(Number)
                .filter(id=>Number.isInteger(id)&&id>0)
        )
)