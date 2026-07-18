import { useEffect, useState } from "react";
import "../styles/productDetails.css";

function ProductDetails(){

    const [product,setProduct] = useState(null);


    useEffect(()=>{

        const data = JSON.parse(
            localStorage.getItem("selectedProduct")
        );

        setProduct(data);

    },[]);



    if(!product){

        return <h2>Product not found</h2>;

    }



    const addToCart = ()=>{

        let cart = JSON.parse(
            localStorage.getItem("cart")
        ) || [];


        cart.push(product);


        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );


        alert("Added to Cart");

    };



    const addWishlist = ()=>{

        let wishlist = JSON.parse(
            localStorage.getItem("wishlist")
        ) || [];


        wishlist.push(product);


        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );


        alert("Added to Wishlist");

    };



    return(

        <div className="product-details-page">


            <div className="product-details-card">


                <img
                src={product.image}
                alt={product.title}
                />


                <h1>
                {product.title}
                </h1>


                <p>
                ⭐⭐⭐⭐⭐ (4.9)
                </p>


                <h2>
                ₹{product.price}
                </h2>


                <p>
                Premium homemade product prepared with quality ingredients and care.
                </p>



                <div className="product-detail-buttons">


                    <button 
                    className="add-cart-btn"
                    onClick={addToCart}
                    >
                    🛒 Add to Cart
                    </button>



                    <button 
                    className="wishlist-btn"
                    onClick={addWishlist}
                    >
                    ❤️ Wishlist
                    </button>


                </div>


            </div>


        </div>

    );

}


export default ProductDetails;