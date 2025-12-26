import type {FC} from "react";
import noImage from '../../../../../assets/noImage.png'

type Props = {
    posterPath: string | null;
    title: string ;
    className?: string ;
};
export const PosterPreview:FC<Props> = ({posterPath, title, className}) => {
    const posterSrc = posterPath ? `https://image.tmdb.org/t/p/w500${posterPath}` : noImage
    return (
        <img className={`${className} size-48 rounded-md`} src={posterSrc} alt={title}/>
    );
};