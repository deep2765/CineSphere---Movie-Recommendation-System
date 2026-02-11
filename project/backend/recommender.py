import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import linear_kernel
from sklearn.preprocessing import MinMaxScaler

class RecommendationEngine:
    def __init__(self, df):
        self.df = df
        self.tfidf_matrix = None
        self.cosine_sim = None
        self.indices = None
        self.norm_indices = None
        self._prepare_engine()

    def _prepare_engine(self):
        """
        Initializes the TF-IDF vectorizer and computes the cosine similarity matrix.
        """
        # TF-IDF Vectorization
        # Stop words 'english' removes common words like 'the', 'a'
        tfidf = TfidfVectorizer(stop_words='english')
        
        # Construct the TF-IDF matrix
        # Using the 'soup' column created in data_loader
        self.tfidf_matrix = tfidf.fit_transform(self.df['soup'])
        
        # Compute Cosine Similarity matrix
        # linear_kernel is faster than cosine_similarity for sparse matrices
        self.cosine_sim = linear_kernel(self.tfidf_matrix, self.tfidf_matrix)
        
        # Reverse mapping of indices and movie titles
        self.indices = pd.Series(self.df.index, index=self.df['title']).drop_duplicates()
        # Normalized indices for robust lookup (lower-cased, trimmed articles)
        def _normalize(t):
            s = str(t).strip().lower()
            if s.startswith('the '):
                s = s[4:]
            return s
        self.norm_indices = pd.Series(self.df.index, index=self.df['title'].apply(_normalize)).drop_duplicates()

    def resolve_title(self, title: str):
        """Resolve user-provided title to dataset canonical title.
        Tries exact, case-insensitive w/o leading 'the', and fuzzy matching.
        """
        import difflib
        
        # 1. Exact match
        if title in self.indices:
            return title
            
        # 2. Case-insensitive match
        # Create a mapping of lowercased titles to original titles if not already done (could be cached)
        lower_map = {t.lower(): t for t in self.indices.index}
        if title.lower() in lower_map:
            return lower_map[title.lower()]

        # 3. Normalized match (strip 'the ', lower, strip whitespace)
        norm = str(title).strip().lower()
        if norm.startswith('the '):
            norm = norm[4:]
        
        # Check against normalized indices
        if norm in self.norm_indices.index:
            idx = self.norm_indices[norm]
            return self.df.iloc[idx]['title']
            
        # 4. Substring match (if high confidence) - helpful for "Interstellar" vs "Interstellar: The Movie"
        # We search for exact substring in original titles
        matches = self.df[self.df['title'].str.contains(title, case=False, regex=False)]
        if not matches.empty:
            # Return the shortest title match (heuristic: "The Matrix" is better than "The Matrix Reloaded" for "Matrix")
            return matches.sort_values(by='title', key=lambda x: x.str.len()).iloc[0]['title']

        # 5. Fuzzy match against available titles
        titles = list(self.indices.index)
        matches = difflib.get_close_matches(title, titles, n=1, cutoff=0.6)
        if matches:
            return matches[0]
            
        return None

    def get_content_recommendations(self, title, top_n=10):
        """
        Returns content-based recommendations for a given movie title.
        """
        canonical = self.resolve_title(title)
        if not canonical or canonical not in self.indices:
            return []
        idx = self.indices[canonical]
        
        # Get pairwise similarity scores
        sim_scores = list(enumerate(self.cosine_sim[idx]))
        
        # Sort based on similarity scores
        sim_scores = sorted(sim_scores, key=lambda x: x[1], reverse=True)
        
        # Get scores of the top_n most similar movies (ignoring itself)
        sim_scores = sim_scores[1:top_n+1]
        
        movie_indices = [i[0] for i in sim_scores]
        
        # Include tagline and overview for richer UI hover effects
        return self.df.iloc[movie_indices][['title', 'vote_average', 'poster_path', 'release_date', 'tagline', 'overview']].to_dict('records')

    def get_popular_movies(self, top_n=10):
        """
        Returns popular movies based on IMDB's weighted rating formula.
        Weighted Rating (WR) = (v / (v+m)) * R + (m / (v+m)) * C
        v = number of votes for the movie
        m = minimum votes required to be listed
        R = average rating of the movie
        C = mean vote across the whole report
        """
        C = self.df['vote_average'].mean()
        m = self.df['vote_count'].quantile(0.90)
        
        q_movies = self.df.copy().loc[self.df['vote_count'] >= m]
        
        def weighted_rating(x, m=m, C=C):
            v = x['vote_count']
            R = x['vote_average']
            return (v/(v+m) * R) + (m/(v+m) * C)
        
        q_movies['score'] = q_movies.apply(weighted_rating, axis=1)
        
        # Sort by score
        q_movies = q_movies.sort_values('score', ascending=False)
        
        # Include tagline and overview for richer hover overlays on opening page
        return q_movies[['title', 'vote_average', 'poster_path', 'release_date', 'tagline', 'overview']].head(top_n).to_dict('records')

    def get_movies_by_mood(self, mood, top_n=10):
        """
        Returns movies based on a 'mood' which maps to genres.
        """
        mood_genre_map = {
            "Happy": ["Comedy", "Family", "Animation"],
            "Sad": ["Drama", "Romance"],
            "Excited": ["Action", "Adventure", "Science Fiction"],
            "Scared": ["Horror", "Thriller", "Mystery"],
            "Thoughtful": ["Documentary", "History"]
        }
        
        target_genres = mood_genre_map.get(mood, [])
        if not target_genres:
            return self.get_popular_movies(top_n)
            
        # Filter movies that contain at least one of the target genres
        # We use the 'genres' string column for simple containment check
        mask = self.df['genres'].apply(lambda x: any(g in str(x) for g in target_genres))
        mood_movies = self.df[mask]
        
        # Sort by popularity/rating within that mood
        # We can reuse the weighted rating logic or just sort by vote_average for simplicity here
        # Let's use vote_average for speed
        mood_movies = mood_movies.sort_values('vote_average', ascending=False)
        
        return mood_movies[['title', 'vote_average', 'poster_path', 'release_date']].head(top_n).to_dict('records')

    def get_movies_by_genre(self, genre: str, top_n=12):
        """
        Returns movies filtered by a single genre string.
        """
        if not genre:
            return []
        
        # Ensure string comparison is robust
        target_genre = str(genre).lower().strip()
        
        # Filter movies where the genre list contains the target genre
        # We assume 'genres' column is a string like "Action, Adventure, Sci-Fi"
        mask = self.df['genres'].apply(lambda x: target_genre in str(x).lower())
        
        subset = self.df[mask]
        if subset.empty:
            return []
            
        # Sort by vote_average then popularity as tie-breaker
        # We prioritize highly rated movies that are also popular
        subset = subset.sort_values(['vote_average', 'popularity'], ascending=[False, False])
        
        return subset[['title', 'vote_average', 'poster_path', 'release_date', 'tagline', 'overview', 'genres']].head(top_n).to_dict('records')

    def list_genres(self):
        """Return a sorted unique list of genres from the dataset."""
        all_genres = self.df['genres'].fillna('').astype(str).str.split(',')
        flat = set()
        for arr in all_genres:
            for g in arr:
                g = g.strip()
                if g:
                    flat.add(g)
        return sorted(flat)

    def get_movie_details(self, title: str):
        """
        Return detailed metadata for a specific movie title.
        """
        matches = self.df[self.df['title'] == title]
        if matches.empty:
            return None
        row = matches.iloc[0]
        # Return a subset of useful fields for the detail page
        return {
            'id': int(row['id']) if 'id' in self.df.columns else None,
            'title': row['title'],
            'original_title': row.get('original_title', row['title']),
            'release_date': str(row['release_date']) if not pd.isna(row['release_date']) else None,
            'genres': row.get('genres', ''),
            'overview': row.get('overview', ''),
            'tagline': row.get('tagline', ''),
            'poster_path': row.get('poster_path', None),
            'backdrop_path': row.get('backdrop_path', None),
            'vote_average': float(row['vote_average']) if not pd.isna(row['vote_average']) else None,
            'vote_count': int(row['vote_count']) if not pd.isna(row['vote_count']) else None,
            'popularity': float(row['popularity']) if not pd.isna(row['popularity']) else None,
            'original_language': row.get('original_language', None),
        }
