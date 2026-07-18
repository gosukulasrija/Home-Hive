import { useEffect, useState } from "react";
import "../styles/food.css";

import ProductCard from "../components/ProductCard";

import pickle from "../assets/pickle.jpg";
import cake from "../assets/cake.jpg";
import sweets from "../assets/sweets.jpg";


function Food() {


const [foods,setFoods] = useState([]);





useEffect(()=>{


const defaultFoods = [


{
image: pickle,
title: "Homemade Mango Pickle",
seller: "Srija",
price: 250
},



{
image: cake,
title: "Homemade Cake",
seller: "Priya",
price: 500
},



{
image: sweets,
title: "Traditional Sweets",
seller: "Anjali",
price: 400
}



];





const adminProducts = JSON.parse(

localStorage.getItem("products")

) || [];





const adminFoods = adminProducts.filter(

(product)=>product.category==="Food"

);





setFoods([

...defaultFoods,

...adminFoods

]);





},[]);









return (


<div className="food-page">


<h1>
🍲 Home Food Marketplace
</h1>



<p>
Fresh homemade food prepared by our community creators.
</p>




<button className="add-food">

+ Add Food

</button>





<div className="product-container">



{

foods.map((food,index)=>(


<ProductCard

key={index}

image={food.image}

title={food.title}

price={food.price}

/>


))


}




</div>





</div>


);


}


export default Food;