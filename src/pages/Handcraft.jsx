import { useEffect, useState } from "react";
import "../styles/handcraft.css";

import bag from "../assets/bag.jpg";
import jewellery from "../assets/jewellery.jpg";
import painting from "../assets/painting.jpg";

import ProductCard from "../components/ProductCard";


function Handcraft() {


const [products,setProducts] = useState([]);





useEffect(()=>{



const defaultProducts = [



{
image: bag,
title: "Handmade Bag",
price: 799
},




{
image: painting,
title: "Wall Painting",
price: 1200
},




{
image: jewellery,
title: "Handmade Jewellery",
price: 499
}



];





const adminProducts = JSON.parse(

localStorage.getItem("products")

) || [];





const adminCrafts = adminProducts.filter(

(product)=>product.category==="Craft"

);





setProducts([

...defaultProducts,

...adminCrafts

]);





},[]);









return (


<div className="handcraft-page">



<h1>
🎨 Handcraft Marketplace
</h1>




<p>
Discover unique handmade products created by talented people.
</p>





<button className="sell-button">

+ Sell Handcraft

</button>





<div className="handcraft-container">





{

products.map((product,index)=>(


<ProductCard

key={index}

image={product.image}

title={product.title}

price={product.price}

/>


))


}





</div>





</div>


);


}


export default Handcraft;