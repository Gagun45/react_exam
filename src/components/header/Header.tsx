import {SearchForm} from "./search-form/SearchForm.tsx";
import {Link} from "react-router";
import {UserInfo} from "./user-info/UserInfo.tsx";

export const Header = () => {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between bg-slate-900 px-6 py-4 shadow-md">
            <Link to={'/'} className="text-xl font-bold tracking-wide text-white">
                🎬 MovieDB
            </Link>

            <nav className="flex items-center gap-6">
                <Link
                    to="genres"
                    className="text-slate-300 transition hover:text-white"
                >
                    Genres
                </Link>

                <SearchForm/>

            </nav>
            <UserInfo/>
        </header>
    );
};