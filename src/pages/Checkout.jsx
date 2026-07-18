import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/checkout.css";

function Checkout() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  const placeOrder = () => {

    if (!name || !phone || !address) {
      alert("Please fill all details.");
      return;
    }

    localStorage.removeItem("cart");

    alert("Order Placed Successfully!");

    navigate("/");

  };

  return (

    <div className="checkout-page">

      <h1>💳 Checkout</h1>

      <div className="checkout-form">

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <textarea
          placeholder="Delivery Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <select
          value={payment}
          onChange={(e) => setPayment(e.target.value)}
        >

          <option>Cash on Delivery</option>

          <option>UPI</option>

          <option>Credit Card</option>

          <option>Debit Card</option>

        </select>

        <button
          className="place-order-btn"
          onClick={placeOrder}
        >
          Place Order
        </button>

      </div>

    </div>

  );

}

export default Checkout;