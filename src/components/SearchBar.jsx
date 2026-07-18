import { useState } from "react";
import { useNavigate } from "react-router-dom";


function SearchBar(){


const [search,setSearch]=useState("");

const navigate=useNavigate();





const handleSearch=()=>{


const value = search.toLowerCase();





if(value.includes("food") || value.includes("pickle") || value.includes("cake") || value.includes("sweet")){


navigate("/food");

return;

}





if(value.includes("craft") || value.includes("bag") || value.includes("jewellery") || value.includes("painting")){


navigate("/handcraft");

return;

}





if(value.includes("video")){


navigate("/videos");

return;

}





alert("No matching category found");



};







return(


<div className="search-container">





<input

type="text"

placeholder="Search food, crafts, videos..."

value={search}

onChange={(e)=>setSearch(e.target.value)}

/>







<button onClick={handleSearch}>

Search

</button>






</div>


);


}


export default SearchBar;