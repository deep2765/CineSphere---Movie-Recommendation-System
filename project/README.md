# 🎬 CineSphere - AI-Powered Movie Recommendation System

A sophisticated, full-stack movie recommendation web application that leverages content-based filtering, TF-IDF vectorization, and cosine similarity to provide personalized movie recommendations. Built with a modern tech stack featuring FastAPI backend and React frontend.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.95+-green.svg)
![React](https://img.shields.io/badge/React-18.0+-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-TSX-blue.svg)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [File Structure](#file-structure)
- [Installation & Setup](#installation--setup)
- [API Documentation](#api-documentation)
- [Recommendation Algorithm](#recommendation-algorithm)
- [Frontend Components](#frontend-components)
- [Data Processing Pipeline](#data-processing-pipeline)
- [Usage Guide](#usage-guide)
- [Configuration](#configuration)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**CineSphere** is a content-based movie recommendation system that analyzes movie metadata (genres, keywords, overview, cast, crew) to suggest films similar to user preferences. The system uses advanced Natural Language Processing (NLP) techniques and machine learning algorithms to provide accurate and personalized recommendations.

### Key Highlights:
- **593M+ records** from TMDB Movie Dataset v11
- **Content-based filtering** using TF-IDF and cosine similarity
- **Real-time search** with autocomplete functionality
- **Mood-based filtering** for emotional context
- **Genre-specific browsing** with visual effects
- **Responsive UI** with cinematic design
- **RESTful API** architecture

---

## ✨ Features

### 🎥 Core Functionality
1. **Personalized Recommendations**
   - Content-based filtering algorithm
   - TF-IDF vectorization on movie "soup" (genres + keywords + overview)
   - Cosine similarity matrix for finding similar movies
   - Weighted rating calculation using vote average and vote count

2. **Smart Search**
   - Real-time autocomplete with fuzzy matching
   - Robust title resolution (exact, case-insensitive, normalized, substring, fuzzy)
   - Search suggestions with year display

3. **Mood-Based Discovery**
   - Categorized recommendations: Exciting, Emotional, Funny, Inspiring, Intense, Mysterious
   - Genre-mood mapping system
   - Curated movie selections for each mood

4. **Genre Exploration**
   - Dedicated genre pages with animated backgrounds
   - Swirl visual effects
   - Grid-based movie display
   - Hover effects with movie details

5. **Movie Details**
   - Comprehensive movie information (title, tagline, overview, genres, ratings)
   - Language badges
   - Release date and popularity metrics
   - Backdrop and poster images

### 🎨 UI/UX Features
- **Cinematic Loading Screen** with Netflix-style intro animation
- **Image Montage** with Ken Burns effect
- **Glass Morphism** design elements
- **Smooth Transitions** and hover effects
- **Responsive Design** for all screen sizes
- **Dark Theme** optimized for viewing comfort

---

## 🛠 Technology Stack

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.8+ | Core programming language |
| **FastAPI** | Latest | High-performance web framework |
| **Uvicorn** | Latest | ASGI server for FastAPI |
| **Pandas** | Latest | Data manipulation and analysis |
| **Scikit-learn** | Latest | Machine learning (TF-IDF, cosine similarity) |
| **NumPy** | Latest | Numerical computations |
| **Python-Multipart** | Latest | Form data handling |
| **Aiofiles** | Latest | Async file operations |

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.0+ | UI library |
| **TypeScript** | TSX | Type-safe JavaScript |
| **Babel Standalone** | Latest | In-browser JSX/TSX compilation |
| **CSS3** | - | Styling and animations |
| **Google Fonts (Outfit)** | - | Typography |

### Data Source
- **Dataset**: TMDB Movie Dataset v11
- **Size**: ~593 MB
- **Format**: CSV
- **Records**: Thousands of movies with comprehensive metadata

---

## 🏗 Project Architecture

```
┌─────────────────┐
│   User Browser  │
└────────┬────────┘
         │ HTTP Requests
         ▼
┌─────────────────────────────────┐
│      FastAPI Backend            │
│  ┌───────────────────────────┐  │
│  │   API Endpoints Layer     │  │
│  │  - /recommend             │  │
│  │  - /popular               │  │
│  │  - /mood                  │  │
│  │  - /genre                 │  │
│  │  - /movie/{title}         │  │
│  │  - /search                │  │
│  └─────────┬─────────────────┘  │
│            │                    │
│  ┌─────────▼─────────────────┐  │
│  │  RecommendationEngine     │  │
│  │  - TF-IDF Vectorizer      │  │
│  │  - Cosine Similarity      │  │
│  │  - Title Resolution       │  │
│  │  - Weighted Rating        │  │
│  └─────────┬─────────────────┘  │
│            │                    │
│  ┌─────────▼─────────────────┐  │
│  │    Data Loader            │  │
│  │  - CSV Processing         │  │
│  │  - Data Cleaning          │  │
│  │  - Feature Engineering    │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
         │ Serves Static Files
         ▼
┌─────────────────────────────────┐
│      React Frontend             │
│  ┌───────────────────────────┐  │
│  │  Components:              │  │
│  │  - App (Main Router)      │  │
│  │  - Navbar                 │  │
│  │  - SearchBar              │  │
│  │  - Hero                   │  │
│  │  - MoodGrid               │  │
│  │  - MovieRow               │  │
│  │  - GenrePage              │  │
│  │  - MovieDetail            │  │
│  │  - LoadingScreen          │  │
│  └───────────────────────────┘  │
└─────────────────────────────────┘
```

---

## 📁 File Structure

```
project/
│
├── backend/                          # Backend application
│   ├── __pycache__/                  # Python cache files
│   ├── data_loader.py                # Data loading and preprocessing
│   ├── main.py                       # FastAPI application entry point
│   ├── recommender.py                # Recommendation engine logic
│   ├── requirements.txt              # Python dependencies
│   └── MODEL_SPEC.md                 # Model specifications
│
├── frontend/                         # Frontend application
│   ├── app.tsx                       # Main React application (13.5 KB)
│   ├── GenrePage.tsx                 # Genre page component (2.5 KB)
│   ├── LoadingScreen.tsx             # Loading screen component (3.5 KB)
│   ├── index.html                    # Entry HTML file (1.6 KB)
│   ├── style.css                     # Global styles (19.8 KB)
│   └── script.js                     # Legacy JavaScript (4.5 KB)
│
├── TMDB_movie_dataset_v11.csv        # Movie dataset (593 MB)
├── README.md                         # This file
└── .vercel/                          # Deployment configuration (optional)
```

### File Descriptions

#### Backend Files

**`backend/main.py`** (3.5 KB)
- FastAPI application initialization
- CORS middleware configuration
- API endpoint definitions
- Static file serving
- Server startup logic

**`backend/recommender.py`** (9.5 KB)
- `RecommendationEngine` class implementation
- TF-IDF vectorization logic
- Cosine similarity computation
- Title resolution with fuzzy matching
- Recommendation methods:
  - `get_recommendations()` - Content-based recommendations
  - `get_popular_movies()` - Top-rated movies by weighted rating
  - `get_mood_movies()` - Mood-based filtering
  - `get_movies_by_genre()` - Genre-specific movies
  - `get_movie_details()` - Detailed movie information
  - `search_movies()` - Search with autocomplete

**`backend/data_loader.py`** (2.1 KB)
- CSV data loading
- Data cleaning and preprocessing
- Feature engineering ("soup" creation)
- Date format conversion
- Missing value handling
- Text normalization

**`backend/requirements.txt`** (73 bytes)
- FastAPI framework
- Uvicorn ASGI server
- Pandas for data manipulation
- Scikit-learn for ML
- NumPy for numerical operations
- Python-multipart for form handling
- Aiofiles for async file operations

#### Frontend Files

**`frontend/app.tsx`** (13.5 KB)
- Main application component
- React Router implementation (hash-based)
- State management for movies and recommendations
- API integration
- Component composition:
  - Navbar with search
  - Hero section
  - Mood grid
  - Movie rows
  - Genre browsing
  - Movie detail view

**`frontend/GenrePage.tsx`** (2.5 KB)
- Genre-specific page component
- Swirl background animations
- Movie grid display
- Fade-in animations
- Genre-based data fetching

**`frontend/LoadingScreen.tsx`** (3.5 KB)
- Cinematic loading screen
- Image montage with Ken Burns effect
- Progress indicators
- Animated transitions
- Netflix-style intro animation

**`frontend/index.html`** (1.6 KB)
- HTML entry point
- Meta tags and SEO configuration
- External library imports (React, Babel)
- Font loading (Google Fonts - Outfit)
- Component script loading

**`frontend/style.css`** (19.8 KB)
- CSS variables for theming
- Global styles
- Component-specific styles
- Animations and transitions:
  - Ken Burns effect
  - Swirl animations
  - Fade transitions
  - Hover effects
  - Loading animations
- Responsive breakpoints
- Glass morphism effects

---

## 🚀 Installation & Setup

### Prerequisites
- **Python**: 3.8 or higher
- **pip**: Latest version
- **Web Browser**: Modern browser with JavaScript enabled

### Step-by-Step Installation

1. **Clone the Repository**
   ```bash
   git clone <your-repo-url>
   cd project
   ```

2. **Install Python Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Verify Dataset**
   - Ensure `TMDB_movie_dataset_v11.csv` is in the project root
   - File size should be ~593 MB

4. **Start the Backend Server**
   ```bash
   # From the project root directory
   python backend/main.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn backend.main:app --host 127.0.0.1 --port 8010 --reload
   ```

5. **Access the Application**
   - Open your web browser
   - Navigate to: `http://127.0.0.1:8010`
   - The application will automatically load

### Startup Sequence
```
1. Backend initializes
   ├── Loads TMDB dataset (may take 30-60 seconds)
   ├── Preprocesses data
   ├── Builds TF-IDF matrix
   ├── Computes cosine similarity
   └── Server ready
   
2. Frontend loads
   ├── Loading screen animation
   ├── React components initialize
   ├── Fetches popular movies
   └── Application ready
```

---

## 📚 API Documentation

### Base URL
```
http://127.0.0.1:8010
```

### Endpoints

#### 1. Get Recommendations
```http
GET /recommend?title={movie_title}
```

**Parameters:**
- `title` (string, required): Movie title to base recommendations on

**Response:**
```json
[
  {
    "title": "Inception",
    "vote_average": 8.4,
    "poster_path": "/path/to/poster.jpg",
    "release_date": "2010-07-16"
  },
  ...
]
```

**Example:**
```bash
curl "http://127.0.0.1:8010/recommend?title=The%20Matrix"
```

---

#### 2. Get Popular Movies
```http
GET /popular?top_n={count}
```

**Parameters:**
- `top_n` (integer, optional): Number of movies to return (default: 20)

**Response:** Array of movie objects sorted by weighted rating

---

#### 3. Get Mood-Based Movies
```http
GET /mood?mood_type={mood}
```

**Parameters:**
- `mood_type` (string, required): One of: `exciting`, `emotional`, `funny`, `inspiring`, `intense`, `mysterious`

**Response:** Array of movies matching the mood

---

#### 4. Get Genre Movies
```http
GET /genre?name={genre_name}&top_n={count}
```

**Parameters:**
- `name` (string, required): Genre name (e.g., "Action", "Drama")
- `top_n` (integer, optional): Number of movies (default: 12)

**Response:** Array of movies in the specified genre

---

#### 5. Get Movie Details
```http
GET /movie/{title}
```

**Parameters:**
- `title` (string, path parameter): Exact movie title

**Response:**
```json
{
  "id": 603,
  "title": "The Matrix",
  "original_title": "The Matrix",
  "release_date": "1999-03-30",
  "genres": "Action, Science Fiction",
  "overview": "Set in the 22nd century...",
  "tagline": "Welcome to the Real World",
  "poster_path": "/path/to/poster.jpg",
  "backdrop_path": "/path/to/backdrop.jpg",
  "vote_average": 8.2,
  "vote_count": 23000,
  "popularity": 67.890,
  "original_language": "en"
}
```

---

#### 6. Search Movies
```http
GET /search?q={query}&limit={count}
```

**Parameters:**
- `q` (string, required): Search query
- `limit` (integer, optional): Max results (default: 10)

**Response:** Array of movies matching the search query

---

#### 7. List Genres
```http
GET /genres
```

**Response:** Array of all available genres

---

## 🧠 Recommendation Algorithm

### Content-Based Filtering

The recommendation system uses **content-based filtering** with the following methodology:

#### 1. Data Preparation
```python
# Feature Engineering: Create "soup"
soup = genres + keywords + overview
```

Each movie is represented by a "soup" string combining:
- **Genres**: Action, Drama, Comedy, etc.
- **Keywords**: Descriptive tags
- **Overview**: Plot synopsis

#### 2. TF-IDF Vectorization
```python
from sklearn.feature_extraction.text import TfidfVectorizer

tfidf = TfidfVectorizer(
    stop_words='english',
    max_features=5000
)
tfidf_matrix = tfidf.fit_transform(df['soup'])
```

**TF-IDF** (Term Frequency-Inverse Document Frequency):
- **TF**: How often a term appears in a document
- **IDF**: How unique the term is across all documents
- **Result**: Matrix of shape (n_movies, 5000)

#### 3. Cosine Similarity
```python
from sklearn.metrics.pairwise import cosine_similarity

cosine_sim = cosine_similarity(tfidf_matrix, tfidf_matrix)
```

**Cosine Similarity** measures the angle between two vectors:
- Range: 0 (completely different) to 1 (identical)
- Computed for all movie pairs
- Result: Matrix of shape (n_movies, n_movies)

#### 4. Recommendation Generation
```python
def get_recommendations(title, top_n=10):
    # 1. Resolve title to canonical form
    idx = resolve_title(title)
    
    # 2. Get similarity scores
    sim_scores = list(enumerate(cosine_sim[idx]))
    
    # 3. Sort by similarity
    sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
    
    # 4. Get top N (excluding the movie itself)
    sim_scores = sim_scores[1:top_n+1]
    
    # 5. Return movie details
    movie_indices = [i[0] for i in sim_scores]
    return df.iloc[movie_indices]
```

### Weighted Rating Formula

For popular movies, we use the **IMDB weighted rating formula**:

```
WR = (v/(v+m)) × R + (m/(v+m)) × C

Where:
- WR = Weighted Rating
- v  = Number of votes for the movie
- m  = Minimum votes required (90th percentile)
- R  = Average rating of the movie
- C  = Mean rating across all movies
```

This ensures that movies with more votes are ranked higher than those with fewer votes but similar ratings.

### Title Resolution Strategy

The system employs a multi-level matching strategy:

1. **Exact Match**: Direct string comparison
2. **Case-Insensitive Match**: Lowercase comparison
3. **Normalized Match**: Remove "the", whitespace, etc.
4. **Substring Match**: Partial title matching
5. **Fuzzy Match**: Levenshtein distance (threshold: 0.6)

---

## 🎨 Frontend Components

### Component Hierarchy

```
App
├── LoadingScreen (conditional)
├── Navbar
│   ├── Logo
│   └── SearchBar
│       └── AutocompletePanel
├── Hero (home view)
├── MoodGrid (home view)
├── MovieRow (home view)
├── GenrePage (genre view)
│   ├── GenreHero
│   │   └── SwirlContainer
│   └── MovieGrid
└── MovieDetail (detail view)
    ├── DetailHero
    └── DetailContent
```

### Component Details

#### **App Component** (`app.tsx`)
**Purpose**: Main application controller and router

**Key Features:**
- Hash-based routing (`#/`, `#/movie/:title`, `#/genre/:name`)
- Global state management
- API integration
- Conditional rendering

**State:**
```typescript
const [popular, setPopular] = useState<Movie[]>([]);
const [recs, setRecs] = useState<Movie[]>([]);
const [recTitle, setRecTitle] = useState<string>('');
const [route, setRoute] = useState<string>('');
```

---

#### **LoadingScreen Component** (`LoadingScreen.tsx`)
**Purpose**: Cinematic intro animation

**Features:**
- Image montage with 3 rotating images
- Ken Burns pan/zoom effect
- Progress bar animation
- Automatic fade-out after 3 seconds

**Animation Sequence:**
```
0s - Show first image
1s - Fade to second image
2s - Fade to third image
3s - Fade out entire loading screen
```

---

#### **GenrePage Component** (`GenrePage.tsx`)
**Purpose**: Genre-specific movie browsing

**Features:**
- Swirl background animations (3 animated orbs)
- Movie grid with fade-in animations
- Genre hero section
- Back navigation

**Props:**
```typescript
interface GenrePageProps {
  genre: string;
  onBack: () => void;
  onOpenMovie: (title: string) => void;
}
```

---

#### **Navbar Component** (within `app.tsx`)
**Features:**
- Fixed positioning
- Glass morphism backdrop
- Search integration
- Logo click to home

---

#### **SearchBar Component** (within `app.tsx`)
**Features:**
- Real-time autocomplete
- Debounced API calls
- Dropdown suggestions
- Year display for results

---

#### **MoodGrid Component** (within `app.tsx`)
**Features:**
- 6 mood categories with emojis
- Hover animations
- Click to filter movies

**Moods:**
- 🎬 Exciting
- 😢 Emotional
- 😂 Funny
- ✨ Inspiring
- 💥 Intense
- 🔍 Mysterious

---

## 📊 Data Processing Pipeline

### 1. Data Loading (`data_loader.py`)

```python
def load_data(filepath: str) -> pd.DataFrame:
    """
    Load and preprocess the TMDB dataset
    """
    # Read CSV
    df = pd.read_csv(filepath)
    
    # Select relevant columns
    columns = [
        'id', 'title', 'overview', 'genres',
        'keywords', 'cast', 'crew', 'vote_average',
        'vote_count', 'popularity', 'release_date',
        'poster_path', 'backdrop_path', 'tagline',
        'original_language', 'original_title'
    ]
    
    # Clean data
    df = df.dropna(subset=['title', 'overview'])
    
    # Process dates
    df['release_date'] = pd.to_datetime(df['release_date'], errors='coerce')
    
    # Filter by vote count (min 50 votes)
    df = df[df['vote_count'] >= 50]
    
    # Create "soup" for TF-IDF
    df['soup'] = df['overview'].fillna('') + ' ' + \
                  df['genres'].fillna('') + ' ' + \
                  df['keywords'].fillna('')
    
    # Normalize text
    df['soup'] = df['soup'].str.lower()
    
    return df
```

### 2. Feature Engineering

**Soup Creation:**
```
soup = overview + genres + keywords
Example: "A computer hacker learns... Action Science Fiction hacker matrix virtual reality"
```

### 3. Text Normalization

**Functions:**
```python
def normalize_text(text: str) -> str:
    """
    Normalize text for matching
    - Convert to lowercase
    - Remove "the" prefix
    - Strip whitespace
    """
    text = str(text).strip().lower()
    if text.startswith('the '):
        text = text[4:]
    return text
```

---

## 📖 Usage Guide

### Finding Movie Recommendations

1. **Search for a Movie**
   - Type in the search bar
   - Select from autocomplete suggestions
   - Press "Search" or click a suggestion

2. **View Recommendations**
   - Scroll to "Recommended for You" section
   - See 10 similar movies
   - Click any movie for details

### Browsing by Mood

1. **Select a Mood**
   - Click any mood card (Exciting, Emotional, etc.)
   - System filters movies by mood-genre mapping

2. **View Results**
   - See movies matching your mood
   - Rated by popularity and vote average

### Exploring Genres

1. **Click a Genre**
   - Available on home page
   - Navigates to dedicated genre page

2. **Genre Page Features**
   - Animated swirl background
   - Grid of top movies in genre
   - Hover for movie details

### Viewing Movie Details

1. **Click Any Movie Card**
   - From any section or page

2. **Detail Page Shows:**
   - Backdrop image
   - Title and tagline
   - Overview
   - Genres
   - Ratings and votes
   - Language badge
   - Release date

---

## ⚙️ Configuration

### Backend Configuration

**Server Settings** (`main.py`):
```python
HOST = "127.0.0.1"
PORT = 8010
RELOAD = True  # Auto-reload on file changes
```

**CORS Settings**:
```python
origins = ["*"]  # Allow all origins (adjust for production)
```

**Data Settings** (`data_loader.py`):
```python
MIN_VOTE_COUNT = 50  # Minimum votes for inclusion
MAX_TF_IDF_FEATURES = 5000  # Max TF-IDF features
```

### Frontend Configuration

**API Base URL** (`app.tsx`):
```typescript
const API_URL = window.location.origin;
```

**Search Debounce**:
```typescript
const DEBOUNCE_DELAY = 300; // milliseconds
```

**Default Limits**:
- Popular movies: 20
- Recommendations: 10
- Search results: 10
- Genre movies: 20

---

## 🎓 Learning Resources

### Machine Learning Concepts Used

1. **TF-IDF Vectorization**
   - [Scikit-learn TF-IDF Documentation](https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html)

2. **Cosine Similarity**
   - [Understanding Cosine Similarity](https://scikit-learn.org/stable/modules/metrics.html#cosine-similarity)

3. **Content-Based Filtering**
   - [Recommender Systems Overview](https://developers.google.com/machine-learning/recommendation/content-based/basics)

### Web Development

1. **FastAPI**
   - [Official FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/)

2. **React with TypeScript**
   - [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)

---

## 🔧 Troubleshooting

### Common Issues

**Issue**: Server won't start
- **Solution**: Check if port 8010 is available
- **Command**: `netstat -ano | findstr :8010`

**Issue**: Dataset not loading
- **Solution**: Verify CSV file path and size (should be ~593 MB)
- **Check**: File exists at `TMDB_movie_dataset_v11.csv`

**Issue**: Slow initial load
- **Solution**: Normal behavior - first load processes 593 MB dataset
- **Wait**: 30-60 seconds on first startup

**Issue**: Search not working
- **Solution**: Ensure backend is running and accessible
- **Check**: Navigate to `http://127.0.0.1:8010/docs` for API docs

**Issue**: Movies not displaying
- **Solution**: Check browser console for errors
- **Verify**: Network tab shows successful API calls

---

## 🚀 Performance Optimization

### Backend Optimizations

1. **Caching**: Cosine similarity matrix computed once at startup
2. **Indexing**: Pandas indexing for fast lookups
3. **Async**: FastAPI async endpoints for concurrent requests
4. **Filtering**: Pre-filter by vote count to reduce dataset size

### Frontend Optimizations

1. **Lazy Loading**: Components render on demand
2. **Debouncing**: Search queries debounced to reduce API calls
3. **CSS**: Hardware-accelerated animations
4. **Images**: Lazy loading for posters

---

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Collaborative filtering
- [ ] Watchlist functionality
- [ ] Advanced filters (year range, rating)
- [ ] Movie trailers integration
- [ ] Social sharing features
- [ ] Recommendation explanations
- [ ] Mobile app version

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername]
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- **TMDB**: For providing the comprehensive movie dataset
- **FastAPI**: For the excellent web framework
- **Scikit-learn**: For machine learning tools
- **React Community**: For the robust UI library

---

## 📞 Support

For support, email your.email@example.com or open an issue on GitHub.

---

**Built with ❤️ using Python, FastAPI, React, and Machine Learning**
