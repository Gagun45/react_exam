import {createRoot} from 'react-dom/client'
import './index.css'
import {RouterProvider} from "react-router";
import {routes} from "./router/routes.tsx";
import {QueryClientProvider} from "@tanstack/react-query";
import {queryClient} from "./service/queryClient/queryClient.ts";


createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
        <RouterProvider router={routes}/>
    </QueryClientProvider>
)
