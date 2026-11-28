# Online Book Store (REST API)

A backend e-commerce application for an online book store, built with Spring Boot, Java and MySQL. It follows a layered architecture (entity, repository, service, controller).

## Features
- Browse, search and manage books and categories
- User registration and login with CUSTOMER and ADMIN roles
- Admin-only book management (add, update, delete)
- Shopping cart: add, view, remove and clear items with a stock check
- Place orders from the cart with automatic stock reduction (transactional)
- Order history per user
- Global exception handling with clear error responses

## Tech Stack
Java, Spring Boot, Spring Data JPA (Hibernate), MySQL, Lombok, Maven, Postman

## Setup
1. Create the database:
   ```sql
   CREATE DATABASE onlinebookstore_db;
   ```
2. Copy `application.properties.example` to `src/main/resources/application.properties` and set your MySQL username and password.
3. Run `BookStoreApplication`. The app starts on `http://localhost:8080` and creates the tables automatically.
4. Import `postman/Bookstore-API.postman_collection.json` into Postman to test the APIs.

## API Endpoints

| Module | Method | Endpoint |
|---|---|---|
| Categories | POST / GET / DELETE | `/api/categories`, `/api/categories/{id}` |
| Books | GET | `/api/books`, `/api/books/{id}`, `/api/books/search?title=` |
| Books (admin) | POST / PUT / DELETE | `/api/books?adminId=`, `/api/books/{id}?adminId=` |
| Users | POST | `/api/users/register`, `/api/users/login` |
| Cart | POST / GET / DELETE | `/api/cart/add`, `/api/cart/{userId}`, `/api/cart/item/{itemId}`, `/api/cart/clear/{userId}` |
| Orders | POST / GET | `/api/orders/place/{userId}`, `/api/orders/user/{userId}`, `/api/orders/{id}` |

## Future Improvements
- Spring Security with JWT authentication
- Password hashing with BCrypt
- Pagination and sorting
- Swagger API documentation