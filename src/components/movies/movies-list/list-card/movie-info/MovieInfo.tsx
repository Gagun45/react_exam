import type {FC} from "react";
import {GenreBadges} from "./genre-badges/GenreBadges.tsx";

type Props = { title: string, overview: string, genreIds: number[] };
export const MovieInfo: FC<Props> = ({genreIds, title}) => {
    return (
        <div>
            <h3>{title}</h3>
            <GenreBadges genreIds={genreIds}/>
        </div>
    );
};