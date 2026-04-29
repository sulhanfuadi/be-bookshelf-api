# Bookshelf API

A clean and lightweight REST API for managing a personal bookshelf, built with **Node.js** and **Hapi**.

This project demonstrates solid backend fundamentals: request validation, resource filtering, immutable IDs, and predictable API responses aligned with testing contracts.

## Highlights
- Full CRUD operations for books
- Query filtering by `name`, `reading`, and `finished`
- Clear error handling for invalid payloads and missing resources
- Postman test collection included for quick verification

## Tech Stack
- Node.js
- Hapi
- nanoid

## Project Structure
- `src/server.js` - Server bootstrap and plugin registration
- `src/routes.js` - Route definitions
- `src/books.js` - In-memory data store
- `src/handlers/` - Request handlers per endpoint
- `test_postman/` - Postman collection/environment and passing-test screenshot

## API Endpoints
- `POST /books`
- `GET /books`
- `GET /books/{bookId}`
- `PUT /books/{bookId}`
- `DELETE /books/{bookId}`

## Run Locally
```bash
npm install
npm run start-dev
```

Default server: `http://localhost:9000`

## Author
**Sulhan Fuadi**
