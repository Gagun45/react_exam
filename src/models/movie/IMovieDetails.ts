export interface IMovieDetails {
    id: number;
    title: string;
    original_title: string;
    overview: string | null;
    release_date: string;
    runtime: number | null;
    genres: { id: number; name: string }[];
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    homepage: string | null;
    imdb_id: string | null;
}