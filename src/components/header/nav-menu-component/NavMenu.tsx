import {Link} from "react-router";

export const NavMenu = () => {
    return (
        <ul>
            <li><Link to={'genres'}>genres</Link></li>
            <li><Link to={'search'}>search</Link></li>
        </ul>
    );
};