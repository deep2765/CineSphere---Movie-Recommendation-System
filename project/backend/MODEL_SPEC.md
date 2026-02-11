# Movie Recommendation Model Specification

This document outlines the data pipeline, model choices, core algorithms, and equations used by the Movie Recommender backend. The implementation lives in `data_loader.py` and `recommender.py` and is built to be fast and explainable.

## Pipeline Overview

1. Data ingestion
   - Load `TMDB_movie_dataset_v11.csv` from the project root.
   - Drop rows missing `title`, `overview`, or `release_date`.
   - Parse `release_date` to datetime and drop invalid dates.
   - Keep top 5,000 movies by `vote_count` to reduce memory/time.

2. Text normalization and feature construction
   - Normalize text (lowercase, strip punctuation) for consistency.
   - Build a `soup` feature by concatenating `overview`, `genres`, and `keywords`.
   - Create list features `genres_list` and `keywords_list` for potential future use.

3. Vectorization
   - Use `TfidfVectorizer(stop_words='english')` to transform `soup` into a sparse matrix `X`.

4. Similarity computation
   - Compute cosine similarity via `linear_kernel(X, X)` for efficient sparse dot products.

5. Indexing
   - Build a `title -> index` mapping to quickly find rows for recommendations.

6. Ranking and retrieval
   - Content-based recommendations: pick top‑N titles with highest cosine similarity to the query title.
   - Popularity ranking: apply IMDB-style weighted rating to surface trending titles.
   - Mood-based picks: map target moods to genres and sort by rating.

## Algorithms and Equations

### TF‑IDF

For term `t`, document `d`, and corpus `D` of size `N`:

- Term frequency: `tf(t, d)` is the count of term `t` in `d` (or a normalized frequency).
- Inverse document frequency: `idf(t, D) = log( N / (1 + df(t)) )`, where `df(t)` is the number of documents containing `t`.
- TF‑IDF weight: `w(t, d) = tf(t, d) * idf(t, D)`.

We use scikit‑learn’s `TfidfVectorizer` which applies smoothing and normalization under the hood.

### Cosine Similarity

Given two TF‑IDF vectors `x` and `y`:

```
cos_sim(x, y) = (x · y) / ( ||x|| * ||y|| )
```

We use `linear_kernel` for performance with sparse matrices; for L2‑normalized vectors, `cos_sim` reduces to a dot product.

### Weighted Rating (IMDB formula)

For a movie with average rating `R`, vote count `v`; corpus mean rating `C`; and threshold `m`:

```
WR = (v / (v + m)) * R + (m / (v + m)) * C
```

This balances quality (`R`) with confidence (`v`), favoring titles with many votes.

### Normalization

When needed for feature scaling (e.g., combining heterogeneous scores), we use `MinMaxScaler`:

```
x_scaled = (x - x_min) / (x_max - x_min)
```

Currently, TF‑IDF and cosine similarity operate on normalized text space; popularity ranking uses WR directly. Future hybrid models may combine scaled content and popularity signals.

## API Endpoints

- `GET /recommend?title=<title>`: Top‑N content‑based recommendations using cosine similarity.
- `GET /popular`: Trending titles ranked by weighted rating.
- `GET /mood?mood_type=<Happy|Sad|Excited|Scared|Thoughtful>`: Genre‑mapped mood picks sorted by rating.
- `GET /search?query=<text>`: Simple title substring search.

## Libraries and Rationale

- `pandas`: robust CSV handling and data manipulation.
- `numpy`: numeric operations and array handling.
- `scikit‑learn`: `TfidfVectorizer` and `linear_kernel` for fast vectorization/similarity; `MinMaxScaler` for optional scaling.
- `fastapi` + `uvicorn`: high‑performance Python API server with async support and easy routing.

## Design Choices

- Content‑based approach is transparent and cold‑start friendly; it relies on metadata and overviews rather than user history.
- The IMDB weighted rating mitigates bias from low‑vote titles in “popular” lists.
- Mood mapping provides a simple, explainable USP and complements content similarity.

## Future Extensions (Optional)

- Hybrid ranking: combine normalized cosine similarity with scaled popularity (`WR`) via a weighted sum.
- Explainable recommendations: surface top contributing tokens/genres for each recommendation.
- Personalized signals: integrate watchlists or session interactions to re‑rank results per user.