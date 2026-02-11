// @ts-nocheck
// React + TypeScript (compiled in-browser via Babel standalone)
// Cinematic UI, autocomplete search, mood picks, and recommendations

// Use React.* hooks explicitly to avoid global redeclarations across scripts.
// Provided globally by LoadingScreen.tsx
declare const LoadingScreen: any;
// Provided globally by GenrePage.tsx
declare const GenrePage: any;

const API_URL = window.location.origin;

type Movie = {
  title: string;
  vote_average: number;
  poster_path?: string;
  release_date: string;
};

type SearchHit = {
  title: string;
  release_date: string;
};

function useDebouncedCallback<T extends (...args: any[]) => any>(fn: T, delay = 250) {
  const timeout = React.useRef<number | null>(null);
  return (...args: Parameters<T>) => {
    if (timeout.current) window.clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => fn(...args), delay);
  };
}

function Splash() {
  const [hidden, setHidden] = React.useState(false);
  React.useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2600);
    return () => clearTimeout(t);
  }, []);
  if (hidden) return null;
  return (
    <div id="loading-screen" className="netflix-intro">
      <div className="letterbox letterbox-top" />
      <div className="letterbox letterbox-bottom" />

      <div className="logo-sequence">
        <div className="logo-text netflix-logo">CineSphere</div>
        <div className="light-beam" />
        <div className="film-grain" />
      </div>
    </div>
  );
}

function Navbar({ onSearchSelect }: { onSearchSelect: (title: string) => void }) {
  return (
    <nav className="navbar fade-in" style={{ animationDelay: '0.6s' }}>
      <div className="logo" onClick={() => window.location.hash = '#/'} style={{ cursor: 'pointer' }}>CineSphere</div>
      <SearchBar onSelect={onSearchSelect} />
    </nav>
  );
}

function SearchBar({ onSelect }: { onSelect: (title: string) => void }) {
  const [query, setQuery] = React.useState('');
  const [hits, setHits] = React.useState<SearchHit[]>([]);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [genres, setGenres] = React.useState<string[]>([]);
  React.useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}/genres`);
        const data = await res.json();
        setGenres(Array.isArray(data) ? data : []);
      } catch { }
    })();
  }, []);
  const debounced = useDebouncedCallback(async (q: string) => {
    if (!q || q.trim().length < 2) { setHits([]); setOpen(false); return; }
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/search?query=${encodeURIComponent(q)}`);
      const data = await res.json();
      setHits(data || []);
      setOpen(true);
    } catch (e) {
      setHits([]);
      setOpen(false);
    } finally {
      setLoading(false);
    }
  }, 250);

  function handleChange(e: any) {
    const v = e.target.value;
    setQuery(v);
    debounced(v);
  }
  function handleSubmit(e: any) {
    e.preventDefault();
    // If query matches a genre, navigate to genre page
    if (query) {
      const match = genres.find(g => g.toLowerCase() === query.trim().toLowerCase());
      if (match) {
        window.location.hash = `#/genre/${encodeURIComponent(match)}`;
        setOpen(false);
        return;
      }
    }
    if (hits.length > 0) onSelect(hits[0].title);
    else if (query) onSelect(query);
    setOpen(false);
  }

  return (
    <div className="search-bar" style={{ position: 'relative' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10 }}>
        <input
          id="search-input"
          placeholder="Search for a movie..."
          value={query}
          onChange={handleChange}
        />
        <button id="search-btn" type="submit">Search</button>
      </form>
      {open && hits.length > 0 && (
        <div className="autocomplete-panel">
          {hits.map((h, i) => (
            <div
              key={`${h.title}-${i}`}
              className="autocomplete-item"
              onClick={() => { onSelect(h.title); setOpen(false); }}
            >
              <span className="item-title">{h.title}</span>
              <span className="item-year">{h.release_date ? new Date(h.release_date).getFullYear() : ''}</span>
            </div>
          ))}
        </div>
      )}
      {loading && <div className="autocomplete-loading">Searching…</div>}
    </div>
  );
}

function Hero() {
  return (
    <header className="hero fade-in" style={{ animationDelay: '0.2s' }}>
      <div className="hero-content">
        <h1>Cinema Reimagined</h1>
        <p>Discover movies tailored to your taste and mood.</p>
        <button className="cta-btn" onClick={() => {
          document.getElementById('mood-section')?.scrollIntoView({ behavior: 'smooth' });
        }}>Get Started</button>
      </div>
      <div className="hero-overlay" />
    </header>
  );
}

function MoodGrid({ onPick }: { onPick: (mood: string) => void }) {
  const moods = React.useMemo(() => [
    { mood: 'Happy', emoji: '😊' },
    { mood: 'Sad', emoji: '😢' },
    { mood: 'Excited', emoji: '🤩' },
    { mood: 'Scared', emoji: '😱' },
    { mood: 'Thoughtful', emoji: '🤔' },
  ], []);
  return (
    <section id="mood-section" className="section fade-in" style={{ animationDelay: '0.4s' }}>
      <h2 className="section-title">How are you feeling?</h2>
      <div className="mood-grid">
        {moods.map(m => (
          <div key={m.mood} className="mood-card" onClick={() => onPick(m.mood)}>
            <span className="emoji">{m.emoji}</span>
            <h3>{m.mood}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

function MovieRow({ title, movies, onCardClick }: { title: string; movies: Movie[]; onCardClick?: (m: Movie) => void }) {
  return (
    <section className="section fade-in" style={{ animationDelay: '0.6s' }}>
      <h2 className="section-title">{title}</h2>
      <div className="movie-row">
        {movies.map((movie, idx) => (
          <div key={`${movie.title}-${idx}`} className="movie-card roll-in" onClick={() => onCardClick?.(movie)}>
            <img className="movie-poster" alt={movie.title} src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} />
            <div className="movie-info">
              <div className="movie-title" title={movie.title}>{movie.title}</div>
              <div className="movie-rating">★ {Number(movie.vote_average).toFixed(1)}</div>
              <div className="movie-date">{new Date(movie.release_date).getFullYear()}</div>
            </div>
            {('tagline' in movie || 'overview' in movie) && (
              <div className="hover-overlay">
                <div className="overlay-title">{movie.title}</div>
                {movie['tagline'] && <div className="overlay-tagline">{movie['tagline']}</div>}
                {movie['overview'] && <div className="overlay-overview">{String(movie['overview']).slice(0, 160)}…</div>}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [popular, setPopular] = React.useState<Movie[]>([]);
  const [recs, setRecs] = React.useState<Movie[]>([]);
  const [recTitle, setRecTitle] = React.useState<string>('Recommended for You');

  // Load popular movies only once
  React.useEffect(() => {
    (async function loadPopular() {
      try {
        const res = await fetch(`${API_URL}/popular`);
        const data = await res.json();
        setPopular(data || []);
      } catch (e) {
        console.error('Error fetching popular:', e);
      }
    })();
  }, []);

  async function fetchRecommendations(title: string) {
    try {
      const res = await fetch(`${API_URL}/recommend?title=${encodeURIComponent(title)}`);
      if (!res.ok) throw new Error('Not found');
      const data = await res.json();
      setRecTitle(`Because you liked "${title}"`);
      setRecs(data || []);
      document.getElementById('root')?.scrollIntoView({ behavior: 'smooth' });
    } catch (e) {
      alert('Could not find recommendations for that title. Try another!');
    }
  }

  async function fetchMood(mood: string) {
    try {
      const res = await fetch(`${API_URL}/mood?mood_type=${encodeURIComponent(mood)}`);
      const data = await res.json();
      setRecTitle(`${mood} Vibes`);
      setRecs(data || []);
      document.getElementById('root')?.scrollIntoView({ behavior: 'smooth' });
    } catch (e) {
      console.error('Error fetching mood:', e);
    }
  }

  function goToDetail(title: string) {
    window.location.hash = `#/movie/${encodeURIComponent(title)}`;
  }

  const [route, setRoute] = React.useState<string>(window.location.hash || '#/');

  React.useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash || '#/');
      window.scrollTo(0, 0); // Ensure scroll to top on navigation
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const match = route.match(/^#\/movie\/(.+)$/);
  const selectedTitle = match ? decodeURIComponent(match[1]) : null;
  const genreMatch = route.match(/^#\/genre\/(.+)$/);
  const selectedGenre = genreMatch ? decodeURIComponent(genreMatch[1]) : null;

  // Render logic based on route
  if (selectedTitle) {
    return <MovieDetail title={selectedTitle} onBack={() => { window.location.hash = '#/'; }} onOpenMovie={goToDetail} />;
  }

  if (selectedGenre) {
    // Use the global GenrePage component
    return <GenrePage genre={selectedGenre} onBack={() => { window.location.hash = '#/'; }} onOpenMovie={goToDetail} />;
  }

  return (
    <div>
      <Splash />
      <Navbar onSearchSelect={goToDetail} />
      <Hero />
      <MoodGrid onPick={fetchMood} />
      {recs.length > 0 && (
        <MovieRow title={recTitle} movies={recs} onCardClick={(m) => goToDetail(m.title)} />
      )}
      <MovieRow title="Trending Now" movies={popular} onCardClick={(m) => goToDetail(m.title)} />
    </div>
  );
}

function MovieDetail({ title, onBack, onOpenMovie }: { title: string; onBack: () => void; onOpenMovie: (t: string) => void }) {
  const [details, setDetails] = React.useState<any>(null);
  const [recs, setRecs] = React.useState<Movie[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);
  const [proc, setProc] = React.useState<any>({ status: 'searching', progress: 12, message: 'Fetching movie details' });
  const [backs, setBacks] = React.useState<string[]>([]);

  React.useEffect(() => {
    setLoading(true);
    setProc({ status: 'searching', progress: 15, message: 'Fetching movie details' });
    (async () => {
      try {
        const d = await (await fetch(`${API_URL}/movie?title=${encodeURIComponent(title)}`)).json();
        setDetails(d);
        setProc({ status: 'calculating', progress: 45, message: 'Analyzing metadata' });
      } catch { }
      try {
        const r = await (await fetch(`${API_URL}/recommend?title=${encodeURIComponent(title)}`)).json();
        setRecs(r || []);
        setProc({ status: 'fetching_ai', progress: 85, message: 'Pulling related recommendations' });
      } catch { }
      // Prepare montage sources from backdrop and top recommendations
      const montage: string[] = [];
      if (details?.backdrop_path) montage.push(`https://image.tmdb.org/t/p/original${details.backdrop_path}`);
      (recs || []).slice(0, 4).forEach(m => {
        if (m.poster_path) montage.push(`https://image.tmdb.org/t/p/w500${m.poster_path}`);
      });
      setBacks(montage);
      setProc({ status: 'complete', progress: 100, message: 'Complete' });
      setTimeout(() => setLoading(false), 350);
    })();
  }, [title]);

  const backdrop = details?.backdrop_path ? `https://image.tmdb.org/t/p/original${details.backdrop_path}` : undefined;

  return (
    <div>
      {loading && <LoadingScreen state={proc} isInitialLoad={false} backdrops={backs} />}
      <nav className="navbar">
        <div className="logo" onClick={onBack} style={{ cursor: 'pointer' }}>← CineSphere</div>
        <SearchBar onSelect={onOpenMovie} />
      </nav>
      <header className="detail-hero" style={{ backgroundImage: backdrop ? `url(${backdrop})` : undefined }}>
        <div className="hero-overlay" />
        <div className="detail-content">
          <h1>{details?.title || title}</h1>
          {details?.tagline && <h3 className="tagline">{details.tagline}</h3>}
          <div className="meta-row">
            {details?.genres && <span className="genres">{details.genres}</span>}
            {details?.original_language && <span className="language-badge">{String(details.original_language).toUpperCase()}</span>}
          </div>
          {details?.overview && <p className="overview">{details.overview}</p>}
          <div className="meta">
            {details?.release_date && <span>{new Date(details.release_date).getFullYear()}</span>}
            {details?.vote_average && <span> • ★ {Number(details.vote_average).toFixed(1)}</span>}
            {details?.vote_count && <span> • {details.vote_count} votes</span>}
          </div>
        </div>
      </header>
      <MovieRow title={`Because you liked "${details?.title || title}"`} movies={recs} onCardClick={(m) => onOpenMovie(m.title)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);