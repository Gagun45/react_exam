import {useSearchParams} from "react-router";

export const usePagination = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const rawPage = Number(searchParams.get("page"));
    const currentPage = rawPage > 1 ? rawPage : 1
    const setPage = (page: number) => {
        setSearchParams(prev=>{
            const params = new URLSearchParams(prev)
            if (page<=1) {
                params.delete('page')
            } else {
                params.set('page', page.toString())
            }
            return params
        }, {replace: true})
    }
    return {currentPage, setPage}
}