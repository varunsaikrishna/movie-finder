const API_KEY = "967d7635"; // just the key
const API_URL = "https://www.omdbapi.com/";

const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("close-modal");
const modalBody = document.getElementById("modal-body");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const query = input.value.trim();
  if (!query) return;

  results.innerHTML = "<p>Loading...</p>";

  try {
    const res = await fetch(`${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (data.Response === "True") {
      results.innerHTML = data.Search.map(movie => `
        <div class="movie" data-id="${movie.imdbID}">
          <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/180x270"}" alt="${movie.Title}">
          <h3>${movie.Title}</h3>
          <p>(${movie.Year})</p>
        </div>
      `).join("");

      // Attach click listeners
      document.querySelectorAll(".movie").forEach(card => {
        card.addEventListener("click", () => {
          const imdbID = card.getAttribute("data-id");
          showDetails(imdbID);
        });
      });

    } else {
      results.innerHTML = `<p>No results found for "${query}"</p>`;
    }
  } catch (err) {
    console.error(err);
    results.innerHTML = "<p>Something went wrong. Please try again.</p>";
  }
});

async function showDetails(imdbID) {
  try {
    const res = await fetch(`${API_URL}?apikey=${API_KEY}&i=${imdbID}&plot=full`);
    const movie = await res.json();

    modalBody.innerHTML = `
      <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/150"}" alt="${movie.Title}">
      <h2>${movie.Title} (${movie.Year})</h2>
      <p><strong>Genre:</strong> ${movie.Genre}</p>
      <p><strong>Director:</strong> ${movie.Director}</p>
      <p><strong>Actors:</strong> ${movie.Actors}</p>
      <p><strong>IMDB Rating:</strong> ${movie.imdbRating}</p>
      <p><strong>Plot:</strong> ${movie.Plot}</p>
    `;

    modal.classList.remove("hidden");
  } catch (err) {
    console.error(err);
    alert("Failed to fetch movie details.");
  }
}

// Close modal
closeModal.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});
