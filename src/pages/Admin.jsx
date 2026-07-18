import { useEffect, useState } from "react";
import "../styles/admin.css";


function Admin(){


const [admin,setAdmin]=useState(null);

const [users,setUsers]=useState([]);

const [products,setProducts]=useState([]);


const [title,setTitle]=useState("");

const [price,setPrice]=useState("");

const [category,setCategory]=useState("Food");

const [image,setImage]=useState("");





useEffect(()=>{


const loggedUser = JSON.parse(
localStorage.getItem("loggedUser")
);



if(!loggedUser || loggedUser.role!=="Admin"){

window.location.href="/admin-login";

return;

}



setAdmin(loggedUser);




const allUsers = JSON.parse(
localStorage.getItem("users")
) || [];


setUsers(allUsers);





const allProducts = JSON.parse(
localStorage.getItem("products")
) || [];


setProducts(allProducts);



},[]);








const addProduct=()=>{


if(!title || !price || !image){

alert("Enter all product details");

return;

}





const product={

title:title,

price:price,

category:category,

image:image

};





const updatedProducts=[

...products,

product

];





setProducts(updatedProducts);



localStorage.setItem(

"products",

JSON.stringify(updatedProducts)

);





alert("Product Added");



setTitle("");

setPrice("");

setImage("");

setCategory("Food");


};









const deleteProduct=(index)=>{


const updatedProducts = products.filter(

(item,i)=>i!==index

);



setProducts(updatedProducts);



localStorage.setItem(

"products",

JSON.stringify(updatedProducts)

);



};









const logout=()=>{


localStorage.removeItem("isLoggedIn");

localStorage.removeItem("loggedUser");



alert("Admin Logout");



window.location.href="/admin-login";


};









return(


<div className="admin-page">





<h1>
👑 Admin Dashboard
</h1>







<div className="admin-card">


<h2>
Welcome {admin?.name}
</h2>


<p>
Role: 👑 Admin
</p>


</div>









<div className="admin-section">


<h2>
👥 Registered Users
</h2>



{

users.map((user,index)=>(


<div 
className="admin-item" 
key={index}
>


<p>

{user.name} - {user.role}

</p>


</div>


))


}


</div>









<div className="admin-section">


<h2>
📦 Add Product
</h2>







<input

placeholder="Product name"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>







<input

placeholder="Price"

value={price}

onChange={(e)=>setPrice(e.target.value)}

/>







<input

placeholder="Image URL"

value={image}

onChange={(e)=>setImage(e.target.value)}

/>







<select

value={category}

onChange={(e)=>setCategory(e.target.value)}

>


<option value="Food">
Food
</option>


<option value="Craft">
Craft
</option>


</select>








<button onClick={addProduct}>

Add Product

</button>





</div>









<div className="admin-section">


<h2>
📦 Products
</h2>






{

products.map((product,index)=>(


<div 
className="admin-item" 
key={index}
>




<p>

{product.title} ₹{product.price}

</p>





<button

onClick={()=>deleteProduct(index)}

>

Delete

</button>




</div>


))


}





</div>








<button

className="logout-btn"

onClick={logout}

>

Logout

</button>







</div>


);


}


export default Admin;