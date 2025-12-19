import {Outlet} from "react-router";
import {Header} from "../components/header/header-component/Header.tsx";

export const MainLayout = () => {
    return (
        <>
            <Header />
            <main><Outlet/></main>
        </>
    );
};