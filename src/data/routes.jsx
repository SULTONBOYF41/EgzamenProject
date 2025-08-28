import { Home, Cart, Shop } from "../pages";


export const routes = [
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/cart",
        element: <Cart />
    },
    {
        path: "/shop",
        element: <Shop />
    },
    
    {
        path: "*",
        element: <Home />
    }
    
]