import "../styles/login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AdminLogin(){

const navigate = useNavigate();


const [email,setEmail]=useState("");

const [password,setPassword]=useState("");





const handleLogin=()=>{


if(!email || !password){

alert("Please enter email and password");

return;

}




if(!email.endsWith("@gmail.com")){

alert("Please enter valid Gmail address");

return;

}





const users = JSON.parse(
localStorage.getItem("users")
) || [];





const admin = users.find(

(user)=>

user.email===email &&
user.password===password &&
user.role==="Admin"

);





if(!admin){

alert("Invalid Admin email or password");

return;

}





localStorage.setItem(

"isLoggedIn",

"true"

);




localStorage.setItem(

"loggedUser",

JSON.stringify(admin)

);




alert("Admin Login Successful");



navigate("/admin");



};





return(


<div className="login-page">


<div className="login-card">


<h1>
👑 Admin Login
</h1>




<input

type="email"

placeholder="Enter Admin Gmail"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>




<input

type="password"

placeholder="Enter Password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>





<button onClick={handleLogin}>

Login

</button>




</div>


</div>


);


}


export default AdminLogin;