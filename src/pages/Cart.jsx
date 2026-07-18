import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/cart.css";

function Cart() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  useEffect(() => {

    const items = JSON.parse(localStorage.getItem("cart")) || [];

    setCart(items);

  }, []);

  const removeItem = (index) => {

    const updated = [...cart];

    updated.splice(index, 1);

    setCart(updated);

    localStorage.setItem("cart", JSON.stringify(updated));

  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (

    <div className="cart-page">

      <h1>🛒 My Cart</h1>

      {

        cart.length === 0 ?

        <h3>Your cart is empty.</h3>

        :

        <>

          {

            cart.map((item, index) => (

              <div
                className="cart-item"
                key={index}
              >

                <img
                  src={item.image}
                  alt={item.title}
                />

                <div>

                  <h3>{item.title}</h3>

                  <p>₹{item.price}</p>

                  <button
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))

          }

          <h2>Total : ₹{total}</h2>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>

        </>

      }

    </div>

  );

}

export default Cart;