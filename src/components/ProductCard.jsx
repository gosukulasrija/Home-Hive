import { useNavigate } from "react-router-dom";


function ProductCard({image,title,price}){


const navigate = useNavigate();



const viewDetails=()=>{


const product={

image:image,

title:title,

price:price

};



localStorage.setItem(

"selectedProduct",

JSON.stringify(product)

);



navigate("/product");


};





return(


<div className="product-card">



<img

src={image}

alt={title}

/>



<h3>

{title}

</h3>




<p>

⭐⭐⭐⭐⭐ (4.9)

</p>




<h3>

₹{price}

</h3>





<button onClick={viewDetails}>

View Details

</button>





</div>


);


}


export default ProductCard;