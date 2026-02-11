const API_URL = ''; // Relative path since served from same origin

// DOM Elements
const loadingScreen = document.getElementById('loading-screen');
const app = document.getElementById('app');
const popularContainer = document.getElementById('popular-container');
const recommendationsContainer = document.getElementById('recommendations-container');
const recSection = document.getElementById('recommendations-section');
const recTitle = document.getElementById('rec-title');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const moodCards = document.querySelectorAll('.mood-card');

// Initialization
window.addEventListener('load', () => {
    // Simulate loading time for effect
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            app.classList.remove('hidden');
            app.style.opacity = '1'; // Ensure it fades in if we added transition
        }, 500);
    }, 2000);

    fetchPopularMovies();
});

// Fetch Functions
async function fetchPopularMovies() {
    try {
        const response = await fetch(`${API_URL}/popular`);
        const movies = await response.json();
        renderMovies(movies, popularContainer);
    } catch (error) {
        console.error('Error fetching popular movies:', error);
    }
}

async function fetchRecommendations(title) {
    try {
        const response = await fetch(`${API_URL}/recommend?title=${encodeURIComponent(title)}`);
        if (!response.ok) throw new Error('Movie not found');
        const movies = await response.json();

        recTitle.textContent = `Because you liked "${title}"`;
        renderMovies(movies, recommendationsContainer);
        recSection.classList.remove('hidden');
        recSection.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        alert('Could not find recommendations for that movie. Try another one!');
    }
}

async function fetchMoodMovies(mood) {
    try {
        const response = await fetch(`${API_URL}/mood?mood_type=${mood}`);
        const movies = await response.json();

        recTitle.textContent = `${mood} Vibes`;
        renderMovies(movies, recommendationsContainer);
        recSection.classList.remove('hidden');
        recSection.scrollIntoView({ behavior: 'smooth' });
    } catch (error) {
        console.error('Error fetching mood movies:', error);
    }
}

// Render Function
function renderMovies(movies, container) {
    container.innerHTML = '';
    movies.forEach(movie => {
        const card = document.createElement('div');
        card.className = 'movie-card';

        // Handle poster path (TMDB API usually needs base URL, but our dataset might have full or partial)
        // Dataset usually has partial like "/abc.jpg". We need TMDB base url.
        const posterBaseUrl = 'https://image.tmdb.org/t/p/w500';
        const posterSrc = movie.poster_path ? `${posterBaseUrl}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image';

        card.innerHTML = `
            <img src="${posterSrc}" alt="${movie.title}" class="movie-poster">
            <div class="movie-info">
                <div class="movie-title" title="${movie.title}">${movie.title}</div>
                <div class="movie-rating">★ ${movie.vote_average.toFixed(1)}</div>
                <div class="movie-date">${new Date(movie.release_date).getFullYear()}</div>
            </div>
        `;

        // Click to get recommendations based on this movie
        card.addEventListener('click', () => {
            fetchRecommendations(movie.title);
        });

        container.appendChild(card);
    });
}

// Event Listeners
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        // For now, let's just try to recommend based on the search query directly
        // Or we could implement a search results view. 
        // Let's treat the search as "I like this movie, give me more"
        fetchRecommendations(query);
    }
});

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

moodCards.forEach(card => {
    card.addEventListener('click', () => {
        const mood = card.dataset.mood;
        fetchMoodMovies(mood);
    });
});
