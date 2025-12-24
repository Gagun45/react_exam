import {Link} from "react-router";
import {SearchForm} from "../search-form/SearchForm.tsx";

export const NavMenu = () => {
    return (
        <nav className="flex gap-4">

        <ul className={'flex gap-2'}>
            <li><Link to={'genres'}>genres</Link></li>
            <li><Link to={'search'}>search</Link></li>
        </ul>
            <SearchForm/>
        </nav>
    );
};