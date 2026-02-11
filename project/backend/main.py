from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from data_loader import load_data
from recommender import RecommendationEngine
import uvicorn
import os

app = FastAPI(title="Movie Recommender API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to hold data and engine
print("Initializing Data and Engine...")
df = load_data()
engine = RecommendationEngine(df)
print("Initialization Complete.")

# Mount static files
# We mount it at /static or serve index.html at root
# Let's serve API at /api and Frontend at /
# But we already defined endpoints at /recommend etc.
# Let's keep API endpoints as is, and serve frontend static files.
# We need to be careful not to shadow API routes.

# Serve static assets (css, js, images)
frontend_path = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'frontend')
app.mount("/assets", StaticFiles(directory=frontend_path), name="assets")

@app.get("/")
async def read_index():
    return FileResponse(os.path.join(frontend_path, 'index.html'))


@app.get("/recommend")
def recommend(title: str = Query(..., description="The title of the movie to get recommendations for")):
    """
    Get content-based recommendations for a specific movie.
    """
    try:
        recommendations = engine.get_content_recommendations(title)
        if not recommendations:
            raise HTTPException(status_code=404, detail="Movie not found or no recommendations available")
        return recommendations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/popular")
def popular():
    """
    Get top rated popular movies.
    """
    return engine.get_popular_movies()

@app.get("/mood")
def mood(mood_type: str = Query(..., description="The mood to filter by (Happy, Sad, Excited, Scared, Thoughtful)")):
    """
    Get recommendations based on mood.
    """
    return engine.get_movies_by_mood(mood_type)

@app.get("/genres")
def genres():
    """List available genres."""
    return engine.list_genres()

@app.get("/genre")
def genre(name: str = Query(..., description="Single genre name to filter by"), top_n: int = 12):
    """Get movies filtered by a genre preference."""
    try:
        results = engine.get_movies_by_genre(name, top_n=top_n)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/search")
def search(query: str):
    """
    Simple search to find movie titles.
    """
    # Case-insensitive partial match
    results = df[df['title'].str.contains(query, case=False, na=False)]
    return results[['title', 'release_date']].head(10).to_dict('records')

@app.get("/movie")
def movie(title: str = Query(..., description="Exact movie title for details")):
    """
    Get detailed information for a specific movie.
    """
    details = engine.get_movie_details(title)
    if not details:
        raise HTTPException(status_code=404, detail="Movie not found")
    return details

if __name__ == "__main__":
    # Bind to localhost on an alternate port to avoid Windows socket restrictions
    uvicorn.run("main:app", host="127.0.0.1", port=8010, reload=True)
