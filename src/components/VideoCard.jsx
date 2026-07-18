function VideoCard({video, deleteVideo}){


return(

<div className="video-card">


{
video.type.startsWith("video") ?

<video
src={video.url}
controls
/>

:

<img
src={video.url}
alt={video.title}
/>

}



<h3>
{video.title}
</h3>


<p>
👤 Creator: Srija
</p>


<button onClick={()=>deleteVideo(video.id)}>
Delete
</button>


</div>

)

}


export default VideoCard;