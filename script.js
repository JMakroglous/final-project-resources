const API_KEY = "413d27c";

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");

let currentMovies = [];

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const searchTerm = searchInput.value.trim();
  console.log("search term:", searchTerm);
  if (searchTerm) {
    fetchMovies(searchTerm);
  }
});

async function fetchMovies(searchTerm) {
  console.log("Fetching movies for", searchTerm);
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`,
    );
    const data = await response.json();

    if (!response.ok || data.Response === "False") {
      throw new Error(data.Error || "Unable to fetch movies");
    }

    console.log("Fetching movies for", searchTerm);
    currentMovies = data.Search || [];
    displayMovies(currentMovies);
  } catch (error) {
    console.error("Error fetching movies:", error);
  }
}

function displayMovies(movies) {
  if (!moviesGrid) return;

  moviesGrid.innerHTML = movies
    .map(
      (movie) => `
    <article>
      <h3>${movie.Title}</h3>
      ${movie.Poster && movie.Poster !== "N/A" ? `<img src="${movie.Poster}" alt="${movie.Title}">` : ""}
      <p>${movie.Year}</p>
    </article>
  `,
    )
    .join("");

  if (resultsInfo) {
    resultsInfo.textContent = `${movies.length} result${movies.length === 1 ? "" : "s"}`;
  }
}

console.log(searchForm, searchInput, moviesGrid, resultsInfo, sortSelect);
