const API_KEY = "413d27c";

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");
const spinner = document.querySelector(".spinner");

let currentMovies = [];

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();

  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

sortSelect.addEventListener("change", (event) => {
  sortMovies(event.target.value);
});

async function fetchMovies(searchTerm) {
  spinner?.classList.add("is-visible");

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`,
    );
    const data = await response.json();

    if (!response.ok || data.Response === "False") {
      throw new Error(data.Error || "Unable to fetch movies");
    }

    currentMovies = data.Search || [];
    displayMovies(currentMovies);
  } catch (error) {
    console.error("Could not load movies:", error);
    moviesGrid.textContent = "Could not load movies. Please try again.";

    if (resultsInfo) {
      resultsInfo.textContent = "";
    }
  } finally {
    spinner?.classList.remove("is-visible");
  }
}

function displayMovies(movies) {
  moviesGrid.innerHTML = movies
    .map((movie) => {
      const poster =
        (movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null);

      return `
        <article class="movie-card">
          ${
            poster
              ? `<img class="movie-card__img" src="${poster}" alt="Poster for ${movie.Title}">`
              : `<div class="movie-card__poster-placeholder">No poster available</div>`
          }
          <h2>${movie.Title}</h2>
          <p class="movie-card__year">${movie.Year}</p>
        </article>
      `;
    })
    .join("");

  if (resultsInfo) {
    resultsInfo.textContent = `${movies.length} result${movies.length === 1 ? "" : "s"}`;
  }
}

function sortMovies(sortType) {
  const sortedMovies = [...currentMovies];

  switch (sortType) {
    case "a-z":
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
      break;
    case "z-a":
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
      break;
    case "newest":
      sortedMovies.sort((a, b) => b.Year.localeCompare(a.Year));
      break;
    case "oldest":
      sortedMovies.sort((a, b) => a.Year.localeCompare(b.Year));
      break;
  }

  displayMovies(sortedMovies);
}

fetchMovies("Marvel");
