async function movie() {
  const ENDPOINT =
    "https://api.themoviedb.org/3/movie/popular?api_key=8476a7ab80ad76f0936744df0430e67c&language=en-US&page=1";
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const box = document.getElementById("box");

  const res = await fetch(ENDPOINT);
  const data = await res.json();

  data.results.forEach((movie) => {
    const movieCard = document.createElement("div");

    movieCard.innerHTML = `
      <div class="eej">
        <img class="image" src="${IMAGE_BASE_URL + movie.poster_path}" />
        <div class="aav">
          <p class="title">${movie.title}</p>
          <p class="date">${movie.release_date.split("-")[0]}</p>
          <p class="count"><span class="star">★</span> ${movie.vote_average.toFixed(
            2
          )}</p>
          <p class="overview">${movie.overview}</p>
        </div>
      </div>
    `;

    box.appendChild(movieCard);
  });
}

movie();
