import {useSearchParams} from "react-router";
import {useEffect} from "react";

export const usePagination = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const paramValue = searchParams.get("page");
    const rawPage = Number(paramValue);

    // useEffect reset url page param in case of manual wrong enter
    useEffect(() => {
        if (paramValue !== null && (rawPage <= 1 || isNaN(rawPage))) {
            setSearchParams(prev => {
                const params = new URLSearchParams(prev)
                params.delete('page')
                return params
            }, {replace: true})
        }
    }, [rawPage, setSearchParams, paramValue]);

    const currentPage = rawPage > 1 ? rawPage : 1

    const setPage = (page: number) => {
        setSearchParams(prev => {
            const params = new URLSearchParams(prev)
            if (page <= 1) {
                params.delete('page')
            } else {
                params.set('page', page.toString())
            }
            return params
        })
    }
    return {currentPage, setPage}
}