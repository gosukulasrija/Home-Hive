import { useNavigate } from "react-router-dom";
import "../styles/features.css";


function Features(){

const navigate = useNavigate();


return(

<div className="features-page">


<h1>
✨ Home Hive Features
</h1>


<div className="features-container">


<div 
className="feature-card"
onClick={()=>navigate("/food")}
>

<h1>
🍲
</h1>

<h2>
Home Food
</h2>

<p>
Fresh homemade food from community creators.
</p>

</div>



<div 
className="feature-card"
onClick={()=>navigate("/handcraft")}
>

<h1>
🎨
</h1>

<h2>
Handcraft
</h2>

<p>
Discover unique handmade products.
</p>

</div>



<div 
className="feature-card"
onClick={()=>navigate("/videos")}
>

<h1>
🎥
</h1>

<h2>
Community Videos
</h2>

<p>
Share and watch creative videos.
</p>

</div>



<div 
className="feature-card"
onClick={()=>navigate("/cart")}
>

<h1>
🛒
</h1>

<h2>
Easy Shopping
</h2>

<p>
Add products to cart and order easily.
</p>

</div>



<div 
className="feature-card"
onClick={()=>navigate("/wishlist")}
>

<h1>
❤️
</h1>

<h2>
Wishlist
</h2>

<p>
Save your favourite products.
</p>

</div>



<div 
className="feature-card"
onClick={()=>navigate("/profile")}
>

<h1>
👤
</h1>

<h2>
Creator Profile
</h2>

<p>
Manage your Home Hive profile.
</p>

</div>


</div>


</div>

)

}


export default Features;