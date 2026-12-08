import { StrictMode } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout.jsx";
import Shop from "./components/Shop.jsx";
import Cart from "./components/Cart.jsx";
import Home from "./components/Home.jsx";
import App from "./App.jsx";

const router = createBrowserRouter([
    {
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "shop", element: <Shop /> },
            { path: "cart", element: <Cart /> },
            { path: "app", element: <App /> },
        ],
    },
]);

export default function Router() {
    return (
        <StrictMode>
            <RouterProvider router={router} />
        </StrictMode>
    );
}