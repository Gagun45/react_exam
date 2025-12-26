import {createBrowserRouter} from "react-router";
import {MainLayout} from "../layouts/MainLayout.tsx";
import {GenresPage} from "../pages/GenresPage.tsx";
import {SearchPage} from "../pages/SearchPage.tsx";
import {HomePage} from "../pages/HomePage.tsx";
import {MoviePage} from "../pages/MoviePage.tsx";

export const routes = createBrowserRouter([
    {
        path: '/', element: <MainLayout/>,
        children: [
            {index: true, element:<HomePage/>},
            {path: 'genres', element: <GenresPage/>},
            {path: 'search', element: <SearchPage/>},
            {path: 'movie/:id', element: <MoviePage/>}
        ]
    }
])