import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layouts/MainLayout.tsx";
import {MoviesPage} from "../pages/MoviesPage.tsx";
import {MoviePage} from "../pages/MoviePage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/', element: <MainLayout/>,
        children: [
            {path: 'movies', element: <MoviesPage/>},
            {path: 'movie/1', element: <MoviePage/>}
        ]
    }
])