// PaymentPage.jsx
import React, { useState } from "react";
import "../css/PaymentPage.css";
import emailjs from "emailjs-com";

function PaymentPage({ onClose, cartItems }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage("");

    if (!cartItems || cartItems.length === 0) {
      setLoading(false);
      setStatusMessage("❌ No items in cart to submit.");
      return;
    }

    // Format cart items
    const itemsSummary = cartItems
      .map(
        (item) =>
          `${item.title} - Qty: ${item.quantity} × $${item.price} = $${(
            item.price * item.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    const totalPrice = cartItems
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(2);

    // Prepare email message
    const messageContent = `
First Name: ${formData.firstName}
Last Name: ${formData.lastName}
Email: ${formData.email}

🛒 Cart Summary:
${itemsSummary}

💰 Total Price: $${totalPrice}
    `;

    console.log("Sending email with data:", {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      cart_items: itemsSummary,
      total_price: totalPrice,
      message: messageContent
    });

    emailjs
      .send(
        "service_yhjh0yt", // Your EmailJS service ID
        "template_qghz5nd", // Your EmailJS template ID
        {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          cart_items: itemsSummary,
          total_price: totalPrice,
          message: messageContent
        },
        "C2I28fYoOv0B9BlV1" // Your EmailJS public key
      )
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setLoading(false);
          setStatusMessage("✅ Order Submitted successfully!");
          setFormData({ firstName: "", lastName: "", email: "" });
        },
        (error) => {
          console.log("FAILED...", error);
          setLoading(false);
          setStatusMessage(
            `❌ Failed to send. Error: ${error.text || "Please try again."}`
          );
        }
      );
  };

  return (
    <div className="payment-overlay">
      <div className="payment-modal">
        <h2>Enter Payment Details</h2>
        <form className="payment-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {loading && <p className="sending-text">Sending Order...</p>}
          <br />
          {statusMessage && <p className="status-text">{statusMessage}</p>}
          <div className="payment-buttons">
            <button type="submit" className="pay-btn2" disabled={loading}>
              {loading ? "Please wait..." : "Submit"}
            </button>
            <button type="button" onClick={onClose} className="cancel-btn2">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentPage;
