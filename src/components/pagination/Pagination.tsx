import type {FC} from "react";

type PaginationProps = {
    page: number;
    totalPages: number;
    onPrev: () => void;
    onNext: () => void;
    isLoading?: boolean;
};

export const Pagination:FC<PaginationProps> = ({isLoading,onNext,onPrev,totalPages,page}) => {
    return (
        <div>
            <button onClick={onPrev} disabled={page <= 1 || isLoading}>
                Prev
            </button>

            <span>
        {page} / {totalPages}
      </span>

            <button onClick={onNext} disabled={page >= totalPages || isLoading}>
                Next
            </button>
        </div>
    );
};