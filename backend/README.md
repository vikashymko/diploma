# Backend Service

This directory contains the Spring Boot backend for the bookstore application.

## Overview

The backend exposes REST API endpoints for:

- user registration and login
- book and author catalog management
- categories and file uploads
- shopping cart, orders, and order management
- favorites and reviews
- role-based access for customers, managers, and administrators
- ML-powered recommendations via an external recommendation service

## Tech Stack

- Java 25+
- Spring Boot
- Spring Security
- Spring Data JPA
- PostgreSQL
- JWT authentication

## Prerequisites

- Java 25 or newer
- Maven (the Maven wrapper is included: `./mvnw` / `mvnw.cmd`)
- PostgreSQL database

## Configuration

Edit `backend/src/main/resources/application.properties` to provide your database and ML service connection values.

Required settings:

- `spring.datasource.url` - PostgreSQL JDBC URL
- `spring.datasource.username` - database username
- `spring.datasource.password` - database password
- `ml.service.url` - recommendation service URL (default: `http://127.0.0.1:9000`)
- `jwt.secret` - secret used for signing JWT tokens

Optional settings in the default properties file:

- `spring.jpa.hibernate.ddl-auto` - controls schema generation
- `spring.jpa.show-sql` - log SQL statements

## Run Locally

### Windows

```powershell
cd backend
./mvnw.cmd clean package
./mvnw.cmd spring-boot:run
```

### macOS/Linux

```bash
cd backend
./mvnw clean package
./mvnw spring-boot:run
```

The backend starts on `http://localhost:8080` by default.

## Build

```bash
cd backend
./mvnw clean package
```

The packaged JAR will be located under `backend/target/`.

## Notes

- The frontend application expects the backend API to be available at `http://localhost:8080`.
- Make sure the ML recommendation service is running if you use the `/api/books/ml-recommended` endpoint.
