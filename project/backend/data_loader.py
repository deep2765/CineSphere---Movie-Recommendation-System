import pandas as pd
import numpy as np
import os
import re

# Define paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, 'TMDB_movie_dataset_v11.csv')

def normalize_text(text):
    """
    Normalizes text by converting to lowercase and removing punctuation.
    """
    if not isinstance(text, str):
        return ""
    # Lowercase
    text = text.lower()
    # Remove punctuation and special characters
    text = re.sub(r'[^\w\s]', '', text)
    return text

def load_data():
    """
    Loads and preprocesses the TMDB dataset.
    Returns a cleaned DataFrame ready for the recommendation engine.
    """
    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")

    # Load data
    df = pd.read_csv(DATA_PATH)

    # Basic cleaning
    df = df.dropna(subset=['title', 'overview', 'release_date'])
    
    # Convert release_date to datetime
    df['release_date'] = pd.to_datetime(df['release_date'], errors='coerce')
    df = df.dropna(subset=['release_date'])
    
    # Filter for movies with some votes to avoid noise
    # Optimization: Keep only top 5,000 movies by vote_count to save memory/time
    df = df.sort_values('vote_count', ascending=False).head(5000)
    
    # Reset index
    df = df.reset_index(drop=True)

    def clean_list_column(x):
        if isinstance(x, str):
            return x.split(', ')
        return []

    df['genres_list'] = df['genres'].apply(clean_list_column)
    df['keywords_list'] = df['keywords'].apply(clean_list_column)

    # Create a 'soup' column for TF-IDF
    # We combine overview, genres, and keywords
    df['soup'] = df['overview'] + ' ' + df['genres'] + ' ' + df['keywords']
    df['soup'] = df['soup'].fillna('')
    
    # Apply text normalization
    df['soup'] = df['soup'].apply(normalize_text)

    return df

if __name__ == "__main__":
    print("Loading data...")
    df = load_data()
    print(f"Data loaded. Shape: {df.shape}")
    print(df[['title', 'soup']].head())
