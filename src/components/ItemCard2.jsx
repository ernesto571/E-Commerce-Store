import "../css/ItemCard.css"
import { useNavigate } from "react-router-dom";
import { useProductContext } from "../Contexts/ProductContext"; // <-- use your product/cart context
import { useState } from "react";


function ItemCard2({ products }) {
    // Assuming products.price is the discounted price
    // and products.discountPercentage contains the discount percent
    const originalPrice = (products.price / (1 - products.discountPercentage / 100)).toFixed(2);
    const navigate = useNavigate();
    const { addToCart } = useProductContext(); // <-- from your ProductContext
    const [added, setAdded] = useState(false);


    const handleClick = () => {
        if (products.id) {
          navigate(`/products/${products.id}`);
        }
      };

      const handleAddCart = () => {
        addToCart(products);
        setAdded(true);
        setTimeout(() => setAdded(false), 1500); // Hide after 1.5 sec
      };

    return (
        <div className="item-container">
            <img src={products.thumbnail} alt={products.title} 
            onClick={handleClick}   
            className="item-image" />

            <div className="item-info">
                <p className="item-name">{products.title}</p>

                <div className="price-section">
                    <h4 className="item-price">${products.price}</h4>
                    <span className="original-price">${originalPrice}</span>
                </div>

                <p className="item-rating">
                    <strong>Rating:</strong>⭐ {products.rating}
                </p>
            </div>

            <button 
                type="button" 
                className="add-cart" 
                onClick={handleAddCart}
            >
                {added ? "✅ Added!" : "Add to cart"}
            </button>
        </div>
    );
}

export default ItemCard2;
