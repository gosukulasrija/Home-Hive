import "../styles/home.css";

import { useNavigate } from "react-router-dom";

import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import CategoryCard from "../components/CategoryCard";

import pickle from "../assets/pickle.jpg";
import bag from "../assets/bag.jpg";
import jewellery from "../assets/jewellery.jpg";


function Home(){

const navigate = useNavigate();


const products=[

{
image:pickle,
title:"Homemade Pickles",
price:250
},

{
image:bag,
title:"Handmade Bag",
price:799
},

{
image:jewellery,
title:"Handmade Jewellery",
price:499
}

];


return(

<div className="home">


<SearchBar/>


<section className="hero">


<h1>
Share Homemade ❤️
</h1>


<h1>
Discover Handmade ✨
</h1>


<p>
Connect with creators and explore unique products.
</p>


<button onClick={()=>navigate("/features")}>

Explore Now

</button>


</section>



<h2>
Categories
</h2>


<div className="category-container">


<CategoryCard
emoji="🍲"
title="Home Food"
/>


<CategoryCard
emoji="🎨"
title="Handcraft"
/>


<CategoryCard
emoji="🎥"
title="Videos"
/>


</div>



<h2>
Popular Products
</h2>



<div className="product-container">


{
products.map((item,index)=>(


<ProductCard

key={index}

image={item.image}

title={item.title}

price={item.price}

/>


))
}


</div>



</div>

)

}


export default Home;