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
        const queryParam = query.trim() ? `?q=${query}` : '';
        navigate(`/search${queryParam}`);
    }
    return (
        <form onSubmit={handleSearch}>
            <input type="search" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type={'submit'}>Search</button>
        </form>
    );
};