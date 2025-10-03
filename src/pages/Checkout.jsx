import React, { useState } from "react";
import { useProductContext } from "../Contexts/ProductContext";
import "../css/Checkout.css";
import PaymentPage from "./PaymentPage";

function Checkout({ onClose }) {
  const { cart } = useProductContext();
  const [showPayment, setShowPayment] = useState(false);

  // Grand total, using numeric conversions and safe fallbacks
  const grandTotal = cart.reduce((sum, item) => {
    const qty = Number(item.quantity ?? item.qty) || 0;
    const price = Number(item.price) || 0;
    return sum + qty * price;
  }, 0);

  return (
    <div className="checkout-overlay" onClick={onClose}>
      <div className="checkout-container" onClick={(e) => e.stopPropagation()}>
        <h2>Checkout</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <ul className="checkout-list">
            {cart.map((item) => {
              const qty = Number(item.quantity ?? item.qty) || 0;
              const price = Number(item.price) || 0;
              return (
                <li key={item.id} className="checkout-item">
                  <span className="checkout-item-left">
                    {item.title} <small className="checkout-item-qty">x{qty}</small>
                  </span>
                  <span className="checkout-item-right">
                    ${price.toFixed(2)} each = ${(price * qty).toFixed(2)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}

        <br />
        <hr />
        <h3 className="checkout-total">Total: ${grandTotal.toFixed(2)}</h3>

        <div className="checkout-actions">
          <button className="chceckout-close-btn" onClick={onClose}>
            Close
          </button>
          <button
            className="chceckout-pay-btn"
            onClick={() => setShowPayment(true)}
            disabled={cart.length === 0}
          >
            Pay Now
          </button>
          {showPayment && (
            <PaymentPage onClose={() => setShowPayment(false)} cartItems={cart} />
          )}
        </div>
      </div>
    </div>
  );
}

export default Checkout;
