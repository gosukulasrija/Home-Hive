import "../styles/login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


function CustomerLogin(){

const navigate = useNavigate();


const [email,setEmail] = useState("");

const [password,setPassword] = useState("");

const [forgot,setForgot] = useState(false);

const [newPassword,setNewPassword] = useState("");



const passwordPattern =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;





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




const user = users.find(

(item)=>

item.email === email &&
item.password === password

);





if(!user){

alert("Invalid email or password");

return;

}





if(user.role !== "Customer"){

alert("Please use Admin Login");

return;

}





localStorage.setItem(
"isLoggedIn",
"true"
);



localStorage.setItem(
"loggedUser",
JSON.stringify(user)
);




alert("Customer Login Successful");


navigate("/profile");



};







const handleForgotPassword=()=>{


const users = JSON.parse(
localStorage.getItem("users")
) || [];



const userIndex = users.findIndex(
(item)=>item.email===email
);




if(userIndex===-1){

alert("Email not registered");

return;

}





if(!passwordPattern.test(newPassword)){


alert(
"Password must contain 8 characters with uppercase, lowercase, number and special character"
);


return;

}




users[userIndex].password=newPassword;



localStorage.setItem(
"users",
JSON.stringify(users)
);



localStorage.setItem(
"user",
JSON.stringify(users[userIndex])
);



alert("Password changed successfully");



setForgot(false);

setNewPassword("");



};






return(

<div className="login-page">


<div className="login-card">



<h1>
🛒 Customer Login
</h1>




<input

type="email"

placeholder="Enter Gmail"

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





<p

onClick={()=>setForgot(true)}

style={{
cursor:"pointer",
color:"#ff7a00",
marginTop:"15px"
}}

>

Forgot Password?

</p>





{

forgot &&

(

<div>


<input

type="password"

placeholder="Enter New Password"

value={newPassword}

onChange={(e)=>setNewPassword(e.target.value)}

/>




<button onClick={handleForgotPassword}>

Reset Password

</button>



</div>

)

}





</div>


</div>


);


}


export default CustomerLogin;