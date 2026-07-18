import { useEffect, useState } from "react";
import "../styles/wishlist.css";

function Wishlist() {

  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("wishlist")) || [];
    setWishlist(items);
  }, []);

  const removeItem = (index) => {
    const updated = [...wishlist];
    updated.splice(index, 1);

    setWishlist(updated);

    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  return (

    <div className="wishlist-page">

      <h1>❤️ My Wishlist</h1>

      {
        wishlist.length === 0 ?

          <h3>No products added.</h3>

          :

          wishlist.map((item, index) => (

            <div className="wishlist-card" key={index}>

              <img src={item.image} alt={item.title} />

              <div>

                <h3>{item.title}</h3>

                <p>₹{item.price}</p>

                <button onClick={() => removeItem(index)}>
                  Remove
                </button>

              </div>

            </div>

          ))

      }

    </div>

  );

}

export default Wishlist;