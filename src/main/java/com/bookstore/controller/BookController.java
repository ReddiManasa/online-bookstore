package com.bookstore.controller;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.bookstore.entity.Book;
import com.bookstore.service.BookService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api/books")
public class BookController {

    @Autowired
    private BookService bookService;

    @PostMapping
    public Book addBook(@RequestParam Long adminId, @RequestBody Book book) {
        return bookService.addBook(adminId, book);
    }

    @GetMapping
    public List<Book> getAllBooks() {
        return bookService.getAllBooks();
    }

    @GetMapping("/search")
    public List<Book> search(@RequestParam String title) {
        return bookService.searchByTitle(title);
    }

    @GetMapping("/{id}")
    public Book getBook(@PathVariable Long id) {
        return bookService.getBookById(id);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id, @RequestParam Long adminId, @RequestBody Book book) {
        return bookService.updateBook(adminId, id, book);
    }

    @DeleteMapping("/{id}")
    public String deleteBook(@PathVariable Long id, @RequestParam Long adminId) {
        bookService.deleteBook(adminId, id);
        return "Book deleted";
    }
}