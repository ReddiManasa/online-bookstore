package com.bookstore.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.bookstore.entity.Book;
import com.bookstore.entity.CartItem;
import com.bookstore.entity.User;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartItemRepository;
import com.bookstore.repository.UserRepository;

@Service
public class CartService {

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookRepository bookRepository;

    public CartItem addToCart(Long userId, Long bookId, Integer quantity) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        CartItem item = cartItemRepository.findByUserIdAndBookId(userId, bookId)
                .orElse(null);

        int newQuantity = quantity;
        if (item != null) {
            newQuantity = item.getQuantity() + quantity;
        }
        if (newQuantity > book.getStock()) {
            throw new RuntimeException("Only " + book.getStock() + " copies in stock");
        }

        if (item == null) {
            item = new CartItem();
            item.setUser(user);
            item.setBook(book);
        }
        item.setQuantity(newQuantity);
        return cartItemRepository.save(item);
    }

    public List<CartItem> viewCart(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    public void removeItem(Long itemId) {
        cartItemRepository.deleteById(itemId);
    }

    @Transactional
    public void clearCart(Long userId) {
        cartItemRepository.deleteByUserId(userId);
    }
}