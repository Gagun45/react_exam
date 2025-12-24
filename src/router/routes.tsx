import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layouts/MainLayout.tsx";
import {GenresPage} from "../pages/GenresPage.tsx";
import {SearchPage} from "../pages/SearchPage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/', element: <MainLayout/>,
        children: [
            {path: 'genres', element: <GenresPage/>},
            {path: 'search', element: <SearchPage/>}
        ]
    }
])