# Books Backend API

This is a backend API for managing books, including CRUD operations, search, filter, sorting, and pagination.

## Features

*   **CRUD Operations:** Create, Read, Update, and Delete books.
*   **Search**: Search books by title, author, or ISBN.
*   **Filtering**: Filter books by genre and price range.
*   **Sorting**: Sort books by various fields (e.g., price, created date).
*   **Pagination**: Efficiently retrieve large lists of books.
*   **Error Handling**: Centralized error handling.
*   **Validation**: Basic input validation.
*   **OOP Structure**: Controllers, Services, Repositories pattern.

## Tech Stack

*   Node.js
*   TypeScript
*   Express.js
*   Mongoose (MongoDB)

## Installation

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Set up environment variables in `.env` (Create one based on usage).
    ```
    MONGODB_URI=mongodb://localhost:27017/your_db_name
    PORT=8080
    ```
4.  Run the server:
    ```bash
    npm run dev
    ```

## API Endpoints

### Auth

* `POST /auth/register`: Register a new user.
* `POST /auth/login`: Login and receive a JWT token.

### Books

*   `GET /books`: Get a list of books with optional query parameters for search, filter, sort, and pagination.
    *   Query Params:
        *   `page`: Page number (default: 1)
        *   `limit`: Items per page (default: 10)
        *   `search`: Search term for title, author, or ISBN
        *   `genre`: Filter by genre
        *   `minPrice`: Minimum price
        *   `maxPrice`: Maximum price
        *   `sort`: Sort field and order (e.g., `price:asc`, `createdAt:desc`)
*   `GET /books/:id`: Get a single book by ID.
*   `POST /books`: Create a new book. **(Requires Auth Token)**
    *   Headers: `Authorization: Bearer <token>`
    *   Body:
        ```json
        {
          "title": "Book Title",
          "author": "Author Name",
          "genre": "Fiction",
          "publishedYear": 2023,
          "price": 19.99,
          "stock": 100,
          "isbn": "123-4567890123"
        }
        ```
*   `PUT /books/:id`: Update a book by ID. **(Requires Auth Token)**
*   `DELETE /books/:id`: Delete a book by ID. **(Requires Auth Token)**
