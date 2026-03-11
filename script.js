const movies = [
{
title:"Inception",
image:"https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg",
description:"Un voleur infiltre les rêves pour voler des secrets."
},
{
title:"Interstellar",
image:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
description:"Une mission spatiale pour sauver l'humanité."
},
{
title:"The Dark Knight",
image:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
description:"Batman affronte le Joker à Gotham."
},
{
title:"Avengers",
image:"https://image.tmdb.org/t/p/w500/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
description:"Les super-héros s'unissent pour sauver la Terre."
}
];

const moviesDiv = document.getElementById("movies");

movies.forEach(movie => {

moviesDiv.innerHTML += `
<div class="card">

<img src="${movie.image}">

<h3>${movie.title}</h3>

<p>${movie.description}</p>

</div>
`;

});