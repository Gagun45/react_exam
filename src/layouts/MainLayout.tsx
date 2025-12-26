import {Outlet} from "react-router";
import {Header} from "../components/header/Header.tsx";

export const MainLayout = () => {
    return (
        <>
            <Header />
            <main><Outlet/></main>
        </>
    );
};