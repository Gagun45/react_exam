import type {FC} from "react";

type PaginationProps = {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    isLoading?: boolean;
};

export const Pagination:FC<PaginationProps> = ({onPageChange,totalPages,page}) => {

    const onPrev = () => onPageChange(page-1)
    const onNext = () => onPageChange(page+1)
    const onFirst = () => onPageChange(1);
    const onLast = () => onPageChange(totalPages);


    return (
        <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <button onClick={onFirst} disabled={page === 1} className={'paginationBtn'}>
                First
            </button>

            <button onClick={onPrev} disabled={page === 1 } className={'paginationBtn'}>
                Prev
            </button>

            <span className="text-slate-200 font-medium px-2">
        {page} / {totalPages}
      </span>

            <button onClick={onNext} disabled={page >= totalPages} className={'paginationBtn'}>
                Next
            </button>

            <button onClick={onLast} disabled={page >= totalPages } className={'paginationBtn'}>
                Last
            </button>
        </div>
    );
};