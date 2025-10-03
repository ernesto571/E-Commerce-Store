import { useProductContext } from "../Contexts/ProductContext";
import { useNavigate } from "react-router-dom";
import "../css/Cart.css";
import { FiShoppingCart } from 'react-icons/fi';
import Checkout from "./Checkout";
import { useState } from "react";

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useProductContext();
  const [showCheckout, setShowCheckout] = useState(false);
  const navigate = useNavigate();

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  return (
    <div className="cart-page">
      <span className="cart-heading">
        <button className="back-btn2" onClick={() => navigate(-1)}>← Back</button>
        <h2 className="cart-title">🛒 My Cart</h2>
        <button onClick={() => setShowCheckout(true)}
              className="checkout-btn">checkout</button>
              {showCheckout && <Checkout onClose={() => setShowCheckout(false)} />}
      </span>

      {cart.length > 0 ? (
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.thumbnail}
                alt={item.title}
                className="cart-img"
                onClick={() => navigate(`/products/${item.id}`)} // ✅ Navigate on click
                style={{ cursor: "pointer" }} // Makes it clear it's clickable
              />
              <div className="cart-details">
                <h3 className="cart-item-name">{item.title}</h3>
                <p className="cart-item-price">$ {item.price}</p>

                <div className="quantity-control">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            <span >
              <span>TOTAL: <strong className="total-price"> ${getTotalPrice().toFixed(2)}</strong></span>
              
            </span>
          </div>
        </div>
      ) : (
        <div className="empty-cart">
          <p className="cart-icon">
            <FiShoppingCart size={120} color="#ed017f" />
          </p>
          <p className="empty-cart-msg">😢 Your cart is empty.</p>
          <div className="empty-cart-total">
            <h3>{getTotalPrice()}</h3>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
