import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Food from "./pages/Food";
import Handcraft from "./pages/Handcraft";
import Videos from "./pages/Videos";
import CustomerLogin from "./pages/CustomerLogin";
import AdminLogin from "./pages/AdminLogin";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import Features from "./pages/Features";
import Admin from "./pages/Admin";


function App() {

return (

<BrowserRouter>

<Navbar />

<Routes>


<Route path="/" element={<Home />} />


<Route path="/food" element={<Food />} />


<Route path="/handcraft" element={<Handcraft />} />


<Route path="/videos" element={<Videos />} />



<Route path="/login" element={<CustomerLogin />} />


<Route path="/admin-login" element={<AdminLogin />} />



<Route path="/signup" element={<Signup />} />


<Route path="/profile" element={<Profile />} />


<Route path="/cart" element={<Cart />} />


<Route path="/wishlist" element={<Wishlist />} />


<Route path="/product" element={<ProductDetails />} />


<Route path="/features" element={<Features />} />


<Route path="/checkout" element={<Checkout />} />


<Route path="/admin" element={<Admin />} />


</Routes>


</BrowserRouter>

);

}


export default App;