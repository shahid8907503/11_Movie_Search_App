// 1. Configuration
const API_KEY = 'YOUR_API_KEY_HERE'; // Get one from themoviedb.org if you want real live data
const API_URL = `https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=${API_KEY}&page=1`;
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280';
const SEARCH_API = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query="`;

// 2. Demo Data (Fallback if no API Key)
const DEMO_MOVIES = [
    {
        title: "Inception",
        poster_path: "/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
        vote_average: 8.8,
        overview: "Cobb, a skilled thief who commits corporate espionage by entering the shared dream state of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious."
    },
    {
        title: "Interstellar",
        poster_path: "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        vote_average: 8.6,
        overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage."
    },
    {
        title: "The Dark Knight",
        poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        vote_average: 9.0,
        overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker."
    },
    {
        title: "Avatar",
        poster_path: "/6EiRUJpuoeQPghrs3YNktfnqOVh.jpg",
        vote_average: 7.5,
        overview: "In the 22nd century, a paraplegic Marine is dispatched to the moon Pandora on a unique mission, but becomes torn between following orders and protecting an alien civilization."
    },
    {
        title: "The Avengers",
        poster_path: "/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg",
        vote_average: 8.0,
        overview: "When an unexpected enemy emerges and threatens global safety and security, Nick Fury, director of the international peacekeeping agency known as S.H.I.E.L.D., finds himself in need of a team to pull the world back from the brink of disaster. Spanning the globe, a daring recruitment effort begins!"
    }
];

const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');

// 3. Initial Load
getMovies(API_URL);

async function getMovies(url) {
    // If we have a placeholder Key, use Demo Data
    if(API_KEY === 'YOUR_API_KEY_HERE') {
        showMovies(DEMO_MOVIES);
        return;
    }

    try {
        const res = await fetch(url);
        const data = await res.json();
        showMovies(data.results);
    } catch (error) {
        showMovies(DEMO_MOVIES); // Fallback on error
    }
}

function showMovies(movies) {
    main.innerHTML = '';

    movies.forEach((movie) => {
        const { title, poster_path, vote_average, overview } = movie;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');

        // Use full URL for API images, or assume base URL for demo
        const imgUrl = poster_path.startsWith('/') ? IMG_PATH + poster_path : poster_path;

        movieEl.innerHTML = `
            <img src="${imgUrl}" alt="${title}">
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="${getClassByRate(vote_average)}">${vote_average}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                ${overview}
            </div>
        `;

        main.appendChild(movieEl);
    });
}

function getClassByRate(vote) {
    if(vote >= 8) {
        return 'green';
    } else if(vote >= 5) {
        return 'orange';
    } else {
        return 'red';
    }
}

// 4. Search Functionality
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const searchTerm = search.value;

    if(searchTerm && searchTerm !== '') {
        if(API_KEY === 'YOUR_API_KEY_HERE') {
            // Demo Search (Local Filter)
            const filtered = DEMO_MOVIES.filter(movie => movie.title.toLowerCase().includes(searchTerm.toLowerCase()));
            showMovies(filtered);
        } else {
            // Real API Search
            getMovies(SEARCH_API + searchTerm);
        }
        search.value = '';
    } else {
        window.location.reload();
    }
});