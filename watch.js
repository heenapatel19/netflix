const movie =
localStorage.getItem(
"selectedMovie"
);

if(movie){

document.querySelector(
".movie-details h1"
).innerText = movie;

}

const video =
document.getElementById(
"videoPlayer"
);

video.volume = 0.7;

video.addEventListener(
"ended",
()=>{

alert(
"Movie Finished!"
);

}
);