const API_KEY = "413d27c";

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");
const moviesGrid = document.querySelector("#moviesGrid");
const resultsInfo = document.querySelector("#resultsInfo");
const sortSelect = document.querySelector("#sortSelect");
const spinner = document.querySelector(".spinner");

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
  const localPosters = {
    "Avengers: Age of Ultron": [
      "./assets/Avengers1.jpg",
      "./assets/Avengers3.jpg",
      "./assets/Avengers4.jpg",
      "./assets/Avengers5.jpg",
      "./assets/Avengers6.jpg",
      "./assets/Avengers7.jpg",
    ],
  };

  moviesGrid.innerHTML = movies
    .map((movie) => {
      const poster =
        localPosters[movie.Title]?.[0] ||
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

let currentMovies = [];

function sortMovies(sortType) {
  const sortedMovies = [...currentMovies];
  switch (sortType) {
    case "a-z":
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
      break;
    case "z-a":
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
      break;
    case "newest":
      sortedMovies.sort((a, b) => a.Year.localeCompare(b.Year));
      break;
    case "oldest":
      sortedMovies.sort((a, b) => b.Year.localeCompare(a.Year));
      break; 

  }

   displayMovies(sortedMovies);

}

    sortSelect.addEventListener("change", (event) => {
      sortMovies(event.target.value);
    });

    async function fetchMovies(searchTerm) {
  spinner.classList.add("is-visible");

  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}`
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

  } finally {
    spinner.classList.remove("is-visible");
  }
}
      // ... existing fetchMovies logic ...
   fetchMovies("Marvel") 
console.table(currentMovies);

console.log(searchForm, searchInput, moviesGrid, resultsInfo, sortSelect);
