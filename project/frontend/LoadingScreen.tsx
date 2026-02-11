// @ts-nocheck
// Dedicated Loading Screen component for search/loading flows
// Compiled in-browser via Babel Standalone and attached to window


/**
 * Processing state used to render progress and copy.
 */
type ProcessingState = {
  status: 'idle' | 'loading_data' | 'vectorizing' | 'calculating' | 'fetching_ai' | 'searching' | 'complete';
  progress: number;
  message?: string;
};

function LoadingScreen({ state, isInitialLoad, backdrops }: { state: ProcessingState; isInitialLoad: boolean; backdrops: string[] }) {
  const [currentBackdropIndex, setCurrentBackdropIndex] = React.useState(0);

  // Cycle through backdrops for the montage effect
  React.useEffect(() => {
    if (state.status !== 'idle' || isInitialLoad) {
      if (!backdrops || backdrops.length === 0) return;
      const interval = setInterval(() => {
        setCurrentBackdropIndex((prev) => (prev + 1) % backdrops.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [state.status, isInitialLoad, backdrops?.length]);

  // Initial App Load - Netflix Style Intro (minimal)
  if (isInitialLoad) {
    return (
      <div className="loading-overlay">
        <div className="cinema-intro">
          <h1 className="cinema-intro-title animate-cinematic-zoom">
            CINESPHERE <span className="ai">AI</span>
          </h1>
        </div>
      </div>
    );
  }

  // Hide when idle or complete
  if (state.status === 'idle' || state.status === 'complete') return null;

  return (
    <div className="loading-overlay">
      {/* Cinematic Background Montage */}
      <div className="montage">
        {backdrops && backdrops.length > 0 && backdrops.map((src, index) => (
          <img
            key={`${src}-${index}`}
            src={src}
            alt="Background"
            className={`montage-img animate-ken-burns ${index === currentBackdropIndex ? 'show' : 'hide'}`}
          />
        ))}
        <div className="montage-gradient" />
      </div>

      <div className="loading-content">
        {/* Central visual indicator */}
        <div className="indicator">
          <div className="indicator-ring">
            <div className="indicator-core" />
          </div>
        </div>

        <div className="loading-text">
          <h2 className="loading-title">
            {state.progress < 100 ? (state.status === 'loading_data' ? 'INITIALIZING DB' : state.status === 'searching' ? 'SEARCHING' : 'PROCESSING') : 'COMPLETE'}
          </h2>

          {/* Progress Bar */}
          <div className="progress">
            <div className="progress-fill" style={{ width: `${state.progress}%` }} />
          </div>

          <div className="loading-subcopy">
            <p className="message">{state.message || ''}</p>
            <p className="inline-log">
              {state.status === 'loading_data' && '>> PARSING CSV DATASET'}
              {state.status === 'vectorizing' && '>> RUNNING TF-IDF VECTORIZATION'}
              {state.status === 'calculating' && '>> COMPUTING COSINE SIMILARITY'}
              {state.status === 'fetching_ai' && '>> GEMINI 2.5 SEMANTIC INFERENCE'}
              {state.status === 'searching' && '>> FETCHING MOVIE DETAILS & RECOMMENDATIONS'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Attach to window for global use without imports
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
window.LoadingScreen = LoadingScreen;