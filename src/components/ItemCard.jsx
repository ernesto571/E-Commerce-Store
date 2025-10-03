import "../css/ItemCard.css";
import { useNavigate } from "react-router-dom";
import { useProductContext } from "../Contexts/ProductContext";
import { useState } from "react";

function ItemCard({ products }) {
  const navigate = useNavigate();
  const { addToCart } = useProductContext(); 
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    if (products.id) {
      navigate(`/products/${products.id}`);
    }
  };

  const handleAddCart = () => {
    // 1. Add product to cart (localStorage handled by ProductContext)
    addToCart(products);

    // 2. Show feedback ✅
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="item-container">
      <img
        src={products.thumbnail}
        alt={products.title}
        onClick={handleClick}
        className="item-image"
        style={{ cursor: "pointer" }}
      />
      <div className="item-info">
        <p className="item-name">{products.title}</p>
        <h4 className="item-price">${products.price}</h4>
        <p className="item-rating">
          <strong>Rating: </strong>⭐ {products.rating}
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

export default ItemCard;
