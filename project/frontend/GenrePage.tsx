// @ts-nocheck
// GenrePage.tsx - Dedicated page for genre-based filtering with "swirl" effects

function GenrePage({ genre, onBack, onOpenMovie }: { genre: string; onBack: () => void; onOpenMovie: (t: string) => void }) {
  const [movies, setMovies] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    (async () => {
      try {
        const res = await fetch(`${window.location.origin}/genre?name=${encodeURIComponent(genre)}&top_n=20`);
        const data = await res.json();
        setMovies(data || []);
      } catch (e) {
        console.error("Failed to fetch genre movies", e);
      } finally {
        setLoading(false);
      }
    })();
  }, [genre]);

  return (
    <div className="genre-page fade-in">
      <nav className="navbar">
        <div className="logo" onClick={onBack} style={{ cursor: 'pointer' }}>← Back to Home</div>
        <div className="genre-header-title">{genre} Movies</div>
      </nav>

      <div className="genre-hero">
        <div className="swirl-container">
          <div className="swirl s1"></div>
          <div className="swirl s2"></div>
          <div className="swirl s3"></div>
        </div>
        <h1 className="genre-title">{genre}</h1>
        <p className="genre-subtitle">Dive into the best of {genre}</p>
      </div>

      <div className="genre-content">
        {loading ? (
          <div className="loading-spinner">Loading...</div>
        ) : (
          <div className="movie-grid">
            {movies.map((movie, idx) => (
              <div
                key={`${movie.title}-${idx}`}
                className="movie-card genre-card"
                onClick={() => onOpenMovie(movie.title)}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <img
                  className="movie-poster"
                  alt={movie.title}
                  src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'}
                />
                <div className="movie-info">
                  <div className="movie-title">{movie.title}</div>
                  <div className="movie-rating">★ {Number(movie.vote_average).toFixed(1)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Expose to global scope for app.tsx
window.GenrePage = GenrePage;