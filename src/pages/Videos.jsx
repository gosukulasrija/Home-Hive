import "../styles/videos.css";

import {useState} from "react";

import VideoCard from "../components/VideoCard";


function Videos(){


const [title,setTitle]=useState("");

const [file,setFile]=useState(null);


const [videos,setVideos]=useState(
JSON.parse(localStorage.getItem("videos")) || []
);



const handleUpload=()=>{


if(!title || !file){

alert("Please add title and select file");

return;

}


const reader=new FileReader();



reader.onload=()=>{


const newVideo={

id:Date.now(),

title:title,

url:reader.result,

type:file.type

};



const updated=[

...videos,

newVideo

];


setVideos(updated);


localStorage.setItem(
"videos",
JSON.stringify(updated)
);


setTitle("");

setFile(null);


};



reader.readAsDataURL(file);


};



const deleteVideo=(id)=>{


const updated=videos.filter(
(video)=>video.id!==id
);


setVideos(updated);


localStorage.setItem(
"videos",
JSON.stringify(updated)
);


};



return(

<div className="videos-page">


<h1>
🎥 Community Videos
</h1>


<p>
Share your creative cooking, crafts and homemade ideas.
</p>



<div className="upload-box">


<input

type="text"

placeholder="Enter video title"

value={title}

onChange={(e)=>setTitle(e.target.value)}

/>



<input

type="file"

accept="image/*,video/*"

onChange={(e)=>setFile(e.target.files[0])}

/>



<button onClick={handleUpload}>
Upload
</button>



</div>




<h2>
Video Gallery
</h2>



<div className="video-container">


{
videos.map((video)=>(

<VideoCard

key={video.id}

video={video}

deleteVideo={deleteVideo}

/>

))
}



</div>


</div>

)


}


export default Videos;