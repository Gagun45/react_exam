import {type FormEvent, useEffect, useState} from "react";
import {useNavigate, useSearchParams} from "react-router";

export const SearchForm = () => {
    const [query, setQuery] = useState('');
    const [searchParams] = useSearchParams()

    const urlQuery = searchParams.get("q") ?? '';
    useEffect(() => {
        setQuery(urlQuery.trim());
    },[urlQuery])

    const navigate = useNavigate();
    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const queryParam = query.trim() ? `?q=${query.trim()}` : '';
        navigate(`/search${queryParam}`);
    }
    return (
        <form
            onSubmit={handleSearch}
            className="flex items-center gap-2"
        >
            <input
                type="search"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-48 rounded-md bg-slate-800 px-3 py-2 text-sm text-white placeholder-slate-400 outline-none ring-1 ring-slate-700 transition focus:ring-2 focus:ring-amber-400"
            />

            <button
                type="submit"
                className="rounded-md bg-amber-400 px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-amber-300 active:scale-95"
            >
                Search
            </button>
        </form>
    );
};