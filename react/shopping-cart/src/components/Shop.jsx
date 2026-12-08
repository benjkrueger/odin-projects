import { useEffect, useState } from "react";
import Item from "./Item.jsx"
import './Shop.css'
import { useOutletContext } from "react-router";

export default function Shop() {
    
    const { setCart, products, loading, error } = useOutletContext();
    const [selectedCategory, setSelectedCategory] = useState(null)

    function addToCart(id, quantity, title, price, image) {
        if (quantity === 0) {return}
        setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + quantity }));
    }

    if (loading) return <p>Loading...</p>
    if (error) return <p>Something went wrong loading the products.</p>;
    const categories = [...new Set(products.map(item => item.category))];

    const shownProducts = selectedCategory === null ? products : products.filter((p) => p.category === selectedCategory)

    return (<>        
        <h1>Shop</h1>
        <div className="categories">
            <div >Categories</div>
            <button  onClick={() => setSelectedCategory(null)}>All Categories</button>
            {categories.map((value) => {return (<button key={value} className="categories" onClick={() => setSelectedCategory(value)}>{value}</button>)})}
        </div>
        <div className="shop-items">
            {shownProducts.map((value) => {
                return (<Item 
                    key={value.id} 
                    id={value.id}
                    title={value.title}
                    price={value.price}
                    description={value.description}
                    category={value.category}
                    image={value.image}
                    rating={value.rating.rate}
                    ratingCount={value.rating.count}
                    onAdd={addToCart}
                />)
            })}
        </div>
        
        
    </>)
} 

/*
{id, title, price, description, category, image, rating, ratingCount}
<Card key={idNumber} id={idNumber} name={cards[idNumber].name} image_url={getImageUrl(cards[idNumber].sprite)} onClick={() => handleClick(idNumber)}/>
*/