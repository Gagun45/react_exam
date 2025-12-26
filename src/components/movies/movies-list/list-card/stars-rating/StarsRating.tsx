import type {FC} from "react";
import '@smastrom/react-rating/style.css';
import {Rating} from "@smastrom/react-rating";

type Props = { voteAverage: number };
export const StarsRating: FC<Props> = ({voteAverage}) => {

    return (
        <div className={'flex gap-2 items-center'}>
        <Rating style={{width:120}} items={10} value={voteAverage} readOnly/>
            <span>({voteAverage.toFixed(2)})</span>
        </div>
    );
};