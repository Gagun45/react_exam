import {Link} from "react-router";

export const NavMenu = () => {
    return (
        <ul>
            <li><Link to={'movies'}>movies</Link></li>
            <li><Link to={'movie/1'}>movie</Link></li>
        </ul>
    );
};