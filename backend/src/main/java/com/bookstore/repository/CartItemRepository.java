package com.bookstore.repository;

import com.bookstore.entity.Book;
import com.bookstore.entity.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.transaction.annotation.Transactional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    @Transactional
    @Modifying
    void deleteByBook(Book book);
}