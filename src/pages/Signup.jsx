import {useState} from "react";
import {useNavigate} from "react-router-dom";
import "../styles/signup.css";


function Signup(){


const navigate = useNavigate();



const [name,setName]=useState("");

const [email,setEmail]=useState("");

const [mobile,setMobile]=useState("");

const [password,setPassword]=useState("");

const [confirmPassword,setConfirmPassword]=useState("");

const [role,setRole]=useState("Customer");





const handleSignup=()=>{


if(!name || !email || !mobile || !password || !confirmPassword || !role){

alert("Please fill all fields");

return;

}





if(!/^[A-Za-z ]+$/.test(name)){

alert("Name should contain only characters");

return;

}





if(!email.endsWith("@gmail.com")){

alert("Please enter valid Gmail address");

return;

}





if(!/^[0-9]{10}$/.test(mobile)){

alert("Mobile number must contain exactly 10 digits");

return;

}





const passwordPattern =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;




if(!passwordPattern.test(password)){


alert(
"Password must contain 8 characters with uppercase, lowercase, number and special character"
);


return;

}





if(password !== confirmPassword){

alert("Passwords do not match");

return;

}





const user={

name:name,

email:email,

mobile:mobile,

password:password,

role:role

};





let users = JSON.parse(

localStorage.getItem("users")

) || [];





const existingUser = users.find(

(item)=>item.email===email

);





if(existingUser){

alert("Email already registered. Please login.");

return;

}





users.push(user);





localStorage.setItem(

"users",

JSON.stringify(users)

);





// save current user

localStorage.setItem(

"user",

JSON.stringify(user)

);





alert("Account created successfully");





setName("");

setEmail("");

setMobile("");

setPassword("");

setConfirmPassword("");

setRole("Customer");





if(role==="Admin"){

navigate("/admin-login");

}

else{

navigate("/login");

}





};







return(


<div className="signup-page">



<h1>
🏠 Join Home Hive
</h1>



<p>
Create your account and start sharing.
</p>





<div className="signup-box">





<input

type="text"

placeholder="Enter your name"

value={name}

onChange={(e)=>setName(e.target.value)}

/>





<input

type="email"

placeholder="Enter Gmail"

value={email}

onChange={(e)=>setEmail(e.target.value)}

/>





<input

type="text"

placeholder="Enter mobile number"

value={mobile}

onChange={(e)=>setMobile(e.target.value)}

/>





<select

value={role}

onChange={(e)=>setRole(e.target.value)}

>


<option value="Customer">
Customer
</option>


<option value="Admin">
Admin
</option>


</select>





<input

type="password"

placeholder="Create password"

value={password}

onChange={(e)=>setPassword(e.target.value)}

/>





<input

type="password"

placeholder="Confirm password"

value={confirmPassword}

onChange={(e)=>setConfirmPassword(e.target.value)}

/>





<button onClick={handleSignup}>

Create Account

</button>





</div>



</div>


);


}


export default Signup;