const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genres: ["Sci-Fi", "Action"],
    poster: "images/movie1.jpg",
    director: "Christopher Nolan",
    actors: "Leonardo DiCaprio",
    description: "Kẻ trộm giấc mơ."
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008,
    genres: ["Action", "Drama"],
    poster: "images/movie2.jpg",
    director: "Christopher Nolan",
    actors: "Christian Bale",
    description: "Batman đối đầu Joker."
  },
  {
    id: 3,
    title: "Interstellar",
    year: 2014,
    genres: ["Sci-Fi", "Adventure"],
    poster: "images/movie3.jpg",
    director: "Christopher Nolan",
    actors: "Matthew McConaughey",
    description: "Du hành không gian cứu nhân loại."
  },
  {
    id: 4,
    title: "Titanic",
    year: 1997,
    genres: ["Romance", "Drama"],
    poster: "images/movi4.jpg",
    director: "James Cameron",
    actors: "Leonardo DiCaprio",
    description: "Chuyến tàu định mệnh."
  },
  {
    id: 5,
    title: "Avatar",
    year: 2009,
    genres: ["Sci-Fi", "Adventure"],
    poster: "images/movie5.jpg",
    director: "James Cameron",
    actors: "Sam Worthington",
    description: "Hành tinh Pandora."
  }
  
  
];

const movieList = document.getElementById("movieList");
const genreBox = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");

let selectedGenres = [];
let searchText = "";

/* Render Movies */
function renderMovies(list) {
  movieList.innerHTML = "";
  list.forEach(movie => {
    const div = document.createElement("div");
    div.className = "movie-card";
    div.innerHTML = `
      <img src="${movie.poster}">
      <h3>${movie.title}</h3>
      <p>${movie.year}</p>
    `;
    div.onclick = () => openModal(movie);
    movieList.appendChild(div);
  });
}

/* Genres */
const genres = [...new Set(movies.flatMap(m => m.genres))];
genres.forEach(g => {
  const label = document.createElement("label");
  label.innerHTML = `
    <input type="checkbox" value="${g}"> ${g}
  `;
  label.querySelector("input").onchange = e => {
    selectedGenres = [...document.querySelectorAll("#genreFilters input:checked")]
      .map(i => i.value);
    filterMovies();
  };
  genreBox.appendChild(label);
});

/* Filter */
function filterMovies() {
  let filtered = movies.filter(m => {
    const matchGenre =
      selectedGenres.length === 0 ||
      selectedGenres.some(g => m.genres.includes(g));

    const matchText =
      m.title.toLowerCase().includes(searchText.toLowerCase());

    return matchGenre && matchText;
  });

  renderMovies(filtered);
}

/* Debounce */
function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

searchInput.addEventListener(
  "input",
  debounce(e => {
    searchText = e.target.value;
    filterMovies();
  }, 400)
);

/* Modal */
const modal = document.getElementById("movieModal");
const modalBody = document.getElementById("modalBody");

function openModal(movie) {
  modal.style.display = "block";
  modalBody.innerHTML = `
    <img src="${movie.poster}" style="width:100%">
    <h2>${movie.title}</h2>
    <p><b>Năm:</b> ${movie.year}</p>
    <p><b>Thể loại:</b> ${movie.genres.join(", ")}</p>
    <p><b>Đạo diễn:</b> ${movie.director}</p>
    <p><b>Diễn viên:</b> ${movie.actors}</p>
    <p>${movie.description}</p>
  `;
}

document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};

/* Dark Mode */
const toggle = document.getElementById("themeToggle");
toggle.checked = localStorage.getItem("theme") === "dark";
document.body.classList.toggle("dark", toggle.checked);

toggle.onchange = () => {
  document.body.classList.toggle("dark", toggle.checked);
  localStorage.setItem("theme", toggle.checked ? "dark" : "light");
};

/* Init */
renderMovies(movies);
