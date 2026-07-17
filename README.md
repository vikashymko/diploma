# Client-Server System for Online Bookstore Automation with Role-Based Access Control and a Recommendation System

Bachelor's diploma project implementing a full-stack online bookstore system with role-based access control and an ML-recommendation service.

## Project Structure

- `backend/` - Spring Boot REST API powered by Java, Spring Security, Spring Data JPA, and PostgreSQL.
- `frontend/` - React + TypeScript application built with Vite for customer-facing experience.
- `ml-service/` - FastAPI microservice for book recommendations using sentence-transformers and cosine similarity.

## Key Features

- Customer workflows:
  - user registration and login
  - book browsing, filtering, and detailed book pages
  - shopping cart and order checkout
  - favorites and book reviews
  - profile management
- Administrative workflows:
  - manage books, authors, categories, and cover images
  - manage users and manager roles
- Manager workflows:
  - review and update order status
- Recommendation features:
  - ML-based recommendations using a sentence-transformer model
  - similar book suggestions
  - popular books endpoint

## Prerequisites

- Java 25+ and Maven (the project includes Maven wrapper in `backend/`)
- PostgreSQL database
- Node.js and npm
- Python 3.11+ for the ML service

## Configuration

### Backend

The backend configuration is located in `backend/src/main/resources/application.properties`.

Required values:

- `spring.datasource.url` - PostgreSQL connection URL
- `spring.datasource.username` - database username
- `spring.datasource.password` - database password
- `ml.service.url` - recommendation service URL (default: `http://127.0.0.1:9000`)
- `jwt.secret` - JWT signing secret

### Frontend

The frontend uses `frontend/.env` for environment variables.

- `VITE_GOOGLE_BOOKS_API_KEY` is used by the frontend to search for book cover suggestions via the Google Books API.

The frontend API base URL is configured in `frontend/src/api/axios.ts` as `http://localhost:8080`.

## Running the Application

### 1. Start the ML recommendation service

Open a terminal in `ml-service/` and create/activate a Python virtual environment if needed.

Windows:

```powershell
cd ml-service
python -m venv venv
.\venv\Scripts\Activate
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn sentence-transformers scikit-learn numpy
python -m uvicorn main:app --host 127.0.0.1 --port 9000
```

macOS/Linux:

```bash
cd ml-service
python3 -m venv venv
source venv/bin/activate
python -m pip install --upgrade pip
python -m pip install fastapi uvicorn sentence-transformers scikit-learn numpy
python -m uvicorn main:app --host 127.0.0.1 --port 9000
```

### 2. Start the backend service

Open a terminal in `backend/`.

Windows:

```powershell
cd backend
.\mvnw.cmd clean package
.\mvnw.cmd spring-boot:run
```

macOS/Linux:

```bash
cd backend
./mvnw clean package
./mvnw spring-boot:run
```

The backend runs by default on `http://localhost:8080`.

### 3. Start the frontend application

Open a terminal in `frontend/`.

```bash
cd frontend
npm install
npm run dev
```

The frontend development server runs by default on `http://localhost:5173`.

## Notes

- The backend expects a PostgreSQL database named `bookstore_db` by default. You can change the name in `backend/src/main/resources/application.properties`.
- The ML service should be running before the backend starts to ensure recommendations are available.
- The frontend consumes the backend API at `http://localhost:8080` and uses the ML recommendation endpoint through the backend.

## Useful Commands

From `backend/`:

- `./mvnw clean package` - build the backend
- `./mvnw spring-boot:run` - run the backend locally
- `./mvnw test` - run backend tests

From `frontend/`:

- `npm install` - install frontend dependencies
- `npm run dev` - start the frontend dev server
- `npm run build` - build the production frontend bundle
- `npm run lint` - run ESLint checks

From `ml-service/`:

- `python -m uvicorn main:app --host 127.0.0.1 --port 9000` - start the recommendation API
