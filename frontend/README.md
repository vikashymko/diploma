# Frontend Application

This directory contains the React + TypeScript frontend for the bookstore application.

## Overview

The frontend is built with Vite and provides a user interface for:

- browsing and filtering books
- viewing author and book details
- managing shopping cart items and checkout
- reading and writing reviews
- marking books as favorites
- browsing recommended and popular books
- registering and logging in users
- administrator and manager UI actions through the backend API

## Prerequisites

- Node.js 18+ and npm
- Backend service running on `http://localhost:8080` (default)

## Configuration

The frontend uses `frontend/.env` for environment variables.

- `VITE_GOOGLE_BOOKS_API_KEY` - Google Books API key used when searching for cover suggestions.

The API base URL is configured in `frontend/src/api/axios.ts`:

- `baseURL: "http://localhost:8080"`

If your backend runs on a different URL, update this file accordingly.

## Install Dependencies

```bash
cd frontend
npm install
```

## Run Locally

```bash
cd frontend
npm run dev
```

By default, Vite starts the frontend at `http://localhost:5173`.

## Build for Production

```bash
cd frontend
npm run build
```

## Linting

```bash
cd frontend
npm run lint
```

## Notes

- Ensure the backend API is running before using the frontend.
- If you change the backend host or port, update `frontend/src/api/axios.ts`.
- The frontend sends requests to backend routes under `/api/`.
