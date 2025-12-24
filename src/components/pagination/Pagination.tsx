import type {FC} from "react";

type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
};

export const Pagination:FC<PaginationProps> = ({isLoading,onPageChange,totalPages,page}) => {

    const onPrev = () => onPageChange(page-1)
    const onNext = () => onPageChange(page+1)

    return (
        <div>
            <button onClick={onPrev} disabled={page === 1 || isLoading}>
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