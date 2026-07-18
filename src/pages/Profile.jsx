import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/profile.css";


function Profile(){

const navigate = useNavigate();


const [user,setUser]=useState(null);

const [videoCount,setVideoCount]=useState(0);



useEffect(()=>{


const isLoggedIn = localStorage.getItem(
"isLoggedIn"
);



if(isLoggedIn === "true"){


const loggedUser = JSON.parse(
localStorage.getItem("loggedUser")
);


setUser(loggedUser);


}



const videos = JSON.parse(
localStorage.getItem("videos")
) || [];


setVideoCount(videos.length);



},[]);





const logout=()=>{


localStorage.removeItem(
"isLoggedIn"
);


localStorage.removeItem(
"loggedUser"
);



alert("Logged out successfully");


window.location.href="/login";


};





if(!user){


return(

<div className="profile-page">


<h1>
👤 Profile
</h1>


<p>
Please login to view your profile.
</p>


</div>

)

}





return(

<div className="profile-page">


<h1>
👤 My Profile
</h1>



<div className="profile-card">



<div className="profile-image">

👤

</div>



<h2>
{user.name}
</h2>



<p>
📧 {user.email}
</p>



<hr/>





<h3>
My Contributions
</h3>





<div className="stats">





<div

onClick={()=>navigate("/videos")}

style={{cursor:"pointer"}}

>

🎥

<h4>
Videos Uploaded
</h4>


<p>
{videoCount}
</p>


</div>






<div

onClick={()=>navigate("/food")}

style={{cursor:"pointer"}}

>

🍲

<h4>
Food Shared
</h4>


<p>
3
</p>


</div>






<div

onClick={()=>navigate("/handcraft")}

style={{cursor:"pointer"}}

>

🎨

<h4>
Crafts Added
</h4>


<p>
3
</p>


</div>





</div>






<button

className="logout-btn"

onClick={logout}

>

Logout

</button>





</div>



</div>

)

}


export default Profile;