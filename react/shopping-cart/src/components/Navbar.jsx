import { Link } from "react-router";
import './Navbar.css'

export default function Navbar({ cart}) {
    console.log("NAVBAR", cart, Object.keys(cart).length === 0)
    const cartDisplay = Object.keys(cart).length === 0 ? "" : `(${Object.keys(cart).length})`
    return (<>
        <nav id="navbar">
            <ul>
                <li>
                    <Link to="/">Home</Link>
                </li>
                <li>
                    <Link to="/Shop">Shop</Link>
                </li>
                <li>
                    <Link to="/Cart">Cart <span class="cartSpan">{cartDisplay}</span></Link>
                </li>
            </ul>
        </nav>
        
    </>)
} 