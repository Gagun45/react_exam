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
    const onFirst = () => onPageChange(1);
    const onLast = () => onPageChange(totalPages);

    const buttonClass = (disabled: boolean) => `px-3 py-1 rounded-md font-medium transition ${
        disabled
            ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
            : 'bg-slate-600 text-white hover:bg-slate-500'
    }`

    return (
        <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            <button onClick={onFirst} disabled={page === 1 || isLoading} className={buttonClass(page === 1)}>
                First
            </button>

            <button onClick={onPrev} disabled={page === 1 || isLoading} className={buttonClass(page === 1 )}>
                Prev
            </button>

            <span className="text-slate-200 font-medium px-2">
        {page} / {totalPages}
      </span>

            <button onClick={onNext} disabled={page >= totalPages || isLoading} className={buttonClass(page >= totalPages)}>
                Next
            </button>

            <button onClick={onLast} disabled={page >= totalPages || isLoading} className={buttonClass(page >= totalPages)}>
                Last
            </button>
        </div>
    );
};