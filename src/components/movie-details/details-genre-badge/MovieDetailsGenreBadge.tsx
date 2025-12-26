import type {FC} from "react";

type Props = {
    genreName: string
};
export const MovieDetailsGenreBadge: FC<Props> = ({genreName}) => {
    return (
        <li
            className={'px-2 py-0.5 text-xs border rounded'}>{genreName}
        </li>
    );
};