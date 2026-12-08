import { useOutletContext } from "react-router";
import "./Cart.css"

export default function Cart() {
    const { cart, setCart, products, loading, error } = useOutletContext();

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Something went wrong loading the products.</p>;

    const lines = Object.entries(cart)
        .map(([id, quantity]) => ({
            id,
            quantity,
            product: products.find((p) => p.id === Number(id)),
        }))
        .filter((line) => line.product);

    const total = lines.reduce(
        (sum, line) => sum + line.product.price * line.quantity,
        0
    );

    function changeQuantity(id, change) {
        setCart((prev) => ({ ...prev, [id]: prev[id] + change }));
    }

    function removeItem(id) {
        setCart((prev) => {
            const next = { ...prev };
            delete next[id];
            return next;
        });
    }

    if (lines.length === 0) {
        return (
            <>
                <h1>Cart</h1>
                <p>Your cart is empty.</p>
            </>
        );
    }

    return (
        <>
            <h1>Cart</h1>
            <div className="row">
                <ul className="cart-items">
                    {lines.map(({ id, quantity, product }) => (
                        <li className="cart-row" key={id}>
                            <img src={product.image} alt={product.title} />
                            <div >
                                <h4>{product.title}</h4>
                                <p>${product.price.toFixed(2)}</p>
                                <div className="cart-buttons">
                                    <button onClick={() => quantity === 1 ? removeItem(id) : changeQuantity(id, -1)}>
                                        {quantity === 1 ? "🗑️" : "-"}
                                    </button>
                                    <p>{quantity}</p>
                                    <button onClick={() => changeQuantity(id, 1)}>+</button>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
                <p className="cart-price">Total: ${total.toFixed(2)}</p>
            </div>
            
        </>
    );
}