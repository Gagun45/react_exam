import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layouts/MainLayout.tsx";
import {MoviePage} from "../pages/MoviePage.tsx";
import {GenresPage} from "../pages/GenresPage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/', element: <MainLayout/>,
        children: [
            {path: 'genres', element: <GenresPage/>},
            {path: 'search', element: <MoviePage/>}
        ]
    }
])