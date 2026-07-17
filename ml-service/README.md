# ML Recommendation Service

This directory contains the FastAPI-based recommendation microservice used by the bookstore backend.

## Overview

The service uses a Sentence Transformer model to compute book embeddings and recommend books based on user interest.

Endpoints:

- `GET /` - health check
- `POST /recommendations` - returns similar books based on the user's interested book IDs

## Recommendation Algorithm

1. Create text representation for each book using:
   - title
   - author
   - categories
   - description

2. Convert book descriptions into embeddings using Sentence Transformer.

3. Calculate cosine similarity between book embeddings.

4. Rank books by similarity score and return top-N recommendations.

## Tech Stack

- Python 3.11+
- FastAPI
- Uvicorn
- sentence-transformers
- scikit-learn
- NumPy

## Prerequisites

- Python 3.11 or newer
- `venv` or another Python virtual environment tool

## Install and Run

### Windows

```powershell
cd ml-service
python -m venv venv
.\venv\Scripts\Activate
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn sentence-transformers scikit-learn numpy
python -m uvicorn main:app --host 127.0.0.1 --port 9000
```

### macOS/Linux

```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn sentence-transformers scikit-learn numpy
python -m uvicorn main:app --host 127.0.0.1 --port 9000
```

The service runs by default on `http://127.0.0.1:9000`.

## Request Format

The recommendation endpoint accepts JSON with the following structure:

```json
{
  "books": [
    {
      "id": 1,
      "title": "Book title",
      "author": "Author name",
      "category": "Category",
      "description": "Book description",
      "language": "en"
    }
  ],
  "interested_book_ids": [1],
  "limit": 5
}
```

## Notes

- The first run may take additional time while the transformer model downloads.
- The backend uses this service by default at the URL configured in `backend/src/main/resources/application.properties`.
- If the service is moved to a different host or port, update `ml.service.url` in the backend configuration.
