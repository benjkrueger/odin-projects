import { useState, useEffect } from "react";
import { Outlet } from "react-router";
import Navbar from "./components/Navbar.jsx";
import "./components/Navbar.css"

export default function Layout() {
    const [cart, setCart] = useState({});
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        fetch("https://fakestoreapi.com/products")
            .then((response) => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.json();
            })
            .then((data) => {
                if (!ignore) setProducts(data);
            })
            .catch((err) => {
                if (!ignore) setError(err);
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });

        return () => {
            ignore = true;
        };
    }, []);

    return (
        <>
            <Navbar cart={cart}/>
            <Outlet context={{ cart, setCart, products, loading, error }} />
        </>
    );
}