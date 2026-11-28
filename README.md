# Online Book Store (Full Stack)

A full stack e-commerce application with a React frontend, a Spring Boot REST API and a MySQL database.

## Project Structure
- `src/` — Spring Boot backend (entity, repository, service, controller)
- `bookstore-frontend/` — React frontend (Vite)
- `postman/` — Postman collection for the APIs

## Features
- Browse and search books
- User registration and login with CUSTOMER and ADMIN roles
- Admin panel to add, edit and delete books and categories
- Shopping cart with a stock check
- Place orders with automatic stock reduction (transactional)
- Order history per user
- Global exception handling with clear error messages

## Tech Stack
React (Vite), Axios, React Router, Java, Spring Boot, Spring Data JPA (Hibernate), MySQL, Lombok, Maven, Postman

## Run the Backend
1. Create the database:
   ```sql
   CREATE DATABASE onlinebookstore_db;
   ```
2. Copy `application.properties.example` to `src/main/resources/application.properties` and set your MySQL username and password.
3. Run `BookStoreApplication`. It starts on `http://localhost:8080` and creates the tables automatically.

## Run the Frontend
```
cd bookstore-frontend
npm install
npm run dev
```
Open `http://localhost:5173` (the backend must be running).

## API Endpoints

| Module | Method | Endpoint |
|---|---|---|
| Categories | POST / GET / DELETE | `/api/categories`, `/api/categories/{id}` |
| Books | GET | `/api/books`, `/api/books/{id}`, `/api/books/search?title=` |
| Books (admin) | POST / PUT / DELETE | `/api/books?adminId=`, `/api/books/{id}?adminId=` |
| Users | POST | `/api/users/register`, `/api/users/login` |
| Cart | POST / GET / DELETE | `/api/cart/add`, `/api/cart/{userId}`, `/api/cart/item/{itemId}`, `/api/cart/clear/{userId}` |
| Orders | POST / GET | `/api/orders/place/{userId}`, `/api/orders/user/{userId}`, `/api/orders/{id}` |

Import `postman/Bookstore-API.postman_collection.json` into Postman to test the APIs.

## Future Improvements
- Spring Security with JWT authentication
- Password hashing with BCrypt
- Pagination and sorting
- Swagger API documentation