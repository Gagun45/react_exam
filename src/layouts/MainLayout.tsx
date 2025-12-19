import {Outlet} from "react-router";

export const MainLayout = () => {
    return (
        <div>
            <header>Header</header>
            <main>Main content</main>
            <Outlet/>
        </div>
    );
};