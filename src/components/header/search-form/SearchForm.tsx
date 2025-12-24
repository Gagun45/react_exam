import {type FormEvent, useState} from "react";
import {useNavigate} from "react-router";

export const SearchForm = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();
    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        navigate(`/search?q=${query}`);
    }
    return (
        <form onSubmit={handleSearch}>
            <input type="search" placeholder="Search..." value={query} onChange={(e) => setQuery(e.target.value)} />
            <button type={'submit'}>Search</button>
        </form>
    );
};