import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";


function Navbar() {


const [cartCount,setCartCount]=useState(0);



useEffect(()=>{


const updateCart=()=>{

const cart = JSON.parse(
localStorage.getItem("cart")
) || [];


setCartCount(cart.length);

};



updateCart();



const interval=setInterval(
updateCart,
500
);



return()=>clearInterval(interval);



},[]);




return(


<nav className="navbar">



<div className="logo">

🏠 Home Hive

</div>





<div className="nav-links">



<Link to="/">
Home
</Link>




<Link to="/food">
🍲 Food
</Link>




<Link to="/handcraft">
🎨 Crafts
</Link>




<Link to="/videos">
🎥 Videos
</Link>




<Link to="/cart">

🛒 Cart ({cartCount})

</Link>




<Link to="/wishlist">

❤️ Wishlist

</Link>




<Link to="/profile">

👤 Profile

</Link>




<Link to="/login">

🛒 Customer Login

</Link>




<Link to="/admin-login">

👑 Admin Login

</Link>




<Link to="/signup">

Signup

</Link>




</div>



</nav>


);


}


export default Navbar;