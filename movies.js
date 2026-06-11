const movies = [

{
title:"Stranger Things",
image:"https://picsum.photos/300/450?random=1"
},

{
title:"Money Heist",
image:"https://picsum.photos/300/450?random=2"
},

{
title:"Wednesday",
image:"https://picsum.photos/300/450?random=3"
},

{
title:"Dark",
image:"https://picsum.photos/300/450?random=4"
},

{
title:"Extraction",
image:"https://picsum.photos/300/450?random=5"
},

{
title:"Squid Game",
image:"https://picsum.photos/300/450?random=6"
}

];

const movieContainer =
document.getElementById("movieContainer");

const myList =
document.getElementById("myList");

function displayMovies(data){

movieContainer.innerHTML = "";

data.forEach(movie => {

movieContainer.innerHTML += `

<div class="movie-card">

<img
src="${movie.image}"
onclick="openMovie('${movie.title}')"
>

<div class="movie-info">

<h3>${movie.title}</h3>

<button onclick='addToList(${JSON.stringify(movie)})'>
Add To List
</button>

</div>

</div>

`;

});

}

displayMovies(movies);

function openMovie(title){

localStorage.setItem(
"selectedMovie",
title
);

window.location.href =
"watch.html";

}

function addToList(movie){

let list =
JSON.parse(
localStorage.getItem("myList")
) || [];

const exists =
list.find(
item => item.title === movie.title
);

if(!exists){

list.push(movie);

localStorage.setItem(
"myList",
JSON.stringify(list)
);

loadMyList();

alert("Added To My List");

}

}

function loadMyList(){

let list =
JSON.parse(
localStorage.getItem("myList")
) || [];

myList.innerHTML = "";

list.forEach(movie => {

myList.innerHTML += `

<div class="movie-card">

<img
src="${movie.image}"
onclick="openMovie('${movie.title}')"
>

<div class="movie-info">

<h3>${movie.title}</h3>

</div>

</div>

`;

});

}

loadMyList();

document
.getElementById("search")
.addEventListener("keyup",(e)=>{

const value =
e.target.value.toLowerCase();

const filtered =
movies.filter(movie =>

movie.title
.toLowerCase()
.includes(value)

);

displayMovies(filtered);

});

function logout(){

localStorage.removeItem(
"netflixUser"
);

window.location.href =
"login.html";

}