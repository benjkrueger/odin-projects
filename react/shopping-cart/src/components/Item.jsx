import { useEffect, useState, useContext } from "react";
import './Item.css'
import StarRating from "./StarRating.jsx"

export default function Item({id, title, price, description, category, image, rating, ratingCount, onAdd}) {
    const [value, setValue] = useState(0)

    const handleChange = (e) => {
        const onlyWholeNumbers = e.target.value.replace(/[^0-9]/g, '');
        setValue(onlyWholeNumbers); 
    }

    const handleInput = (e) => {
        setValue(e.target.value.replace(/[^0-9]/g, ''))
    }

    return (<div className="card">
        <img src={image}></img>
        <h4>{title}</h4>
        <p className="price">${price.toFixed(2)}</p>
        <StarRating value={rating} count={ratingCount}/>
        <p className="category">{category}</p>
        <div>
            <button onClick={() => setValue(Number(value) - 1)}>-</button>
            <input type="text" inputMode="numeric" min="0" onInput={handleInput} value={value} onChange={handleChange} />
            <button onClick={() => setValue(Number(value) + 1)}>+</button>
            <button onClick={() => {onAdd(id, Number(value), title, price, image); setValue(0);}}>Add to Cart</button>
        </div>
        
    </div>)
} 

/*

        <p class="description">{description}</p>
*/