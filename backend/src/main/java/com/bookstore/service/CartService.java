package com.bookstore.service;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartItemResponse;
import com.bookstore.dto.CartResponse;
import com.bookstore.dto.UpdateCartItemRequest;
import com.bookstore.entity.Book;
import com.bookstore.entity.Cart;
import com.bookstore.entity.CartItem;
import com.bookstore.entity.User;
import com.bookstore.mapper.BookMapper;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final BookRepository bookRepository;
    private final BookMapper bookMapper;

    public CartService(CartRepository cartRepository,
                       BookRepository bookRepository,
                       BookMapper bookMapper) {
        this.cartRepository = cartRepository;
        this.bookRepository = bookRepository;
        this.bookMapper = bookMapper;
    }

    public CartResponse getCart(User user) {
        Cart cart = getOrCreateCart(user);
        return toCartResponse(cart);
    }

    @Transactional
    public CartResponse addToCart(User user, AddToCartRequest request) {
        Cart cart = getOrCreateCart(user);

        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (book.getDeleted() != null && book.getDeleted()) {
            throw new RuntimeException("Цю книгу видалено з каталогу");
        }

        if (request.getQuantity() > book.getStockQuantity()) {
            throw new RuntimeException("Недостатньо товару на складі");
        }

        CartItem existingItem = cart.getItems()
                .stream()
                .filter(item -> item.getBook().getId().equals(book.getId()))
                .findFirst()
                .orElse(null);

        if (existingItem != null) {
            int newQuantity = existingItem.getQuantity() + request.getQuantity();

            if (newQuantity > book.getStockQuantity()) {
                throw new RuntimeException("Недостатньо товару на складі");
            }

            existingItem.setQuantity(newQuantity);
        } else {
            CartItem item = new CartItem();
            item.setCart(cart);
            item.setBook(book);
            item.setQuantity(request.getQuantity());

            cart.getItems().add(item);
        }

        return toCartResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse updateQuantity(User user, Long cartItemId, UpdateCartItemRequest request) {
        Cart cart = getOrCreateCart(user);

        CartItem item = cart.getItems()
                .stream()
                .filter(cartItem -> cartItem.getId().equals(cartItemId))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Товар у кошику не знайдено"));

        if (request.getQuantity() > item.getBook().getStockQuantity()) {
            throw new RuntimeException("Недостатньо товару на складі");
        }

        item.setQuantity(request.getQuantity());

        return toCartResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse removeItem(User user, Long itemId) {
        Cart cart = getOrCreateCart(user);

        boolean removed = cart.getItems().removeIf(item -> item.getId().equals(itemId));

        if (!removed) {
            throw new RuntimeException("Товар у кошику не знайдено");
        }

        return toCartResponse(cartRepository.save(cart));
    }

    private Cart getOrCreateCart(User user) {
        return cartRepository.findByUser(user)
                .orElseGet(() -> {
                    Cart cart = new Cart();
                    cart.setUser(user);
                    return cartRepository.save(cart);
                });
    }

    private CartResponse toCartResponse(Cart cart) {
        return new CartResponse(
                cart.getId(),
                cart.getItems()
                        .stream()
                        .filter(item ->
                                item.getBook() != null &&
                                        (item.getBook().getDeleted() == null ||
                                                !item.getBook().getDeleted())
                        )
                        .map(item -> new CartItemResponse(
                                item.getId(),
                                item.getQuantity(),
                                bookMapper.toShortResponse(item.getBook())
                        ))
                        .toList()
        );
    }
}