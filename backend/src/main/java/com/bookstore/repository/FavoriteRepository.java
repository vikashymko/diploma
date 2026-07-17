package com.bookstore.repository;

import com.bookstore.entity.Book;
import com.bookstore.entity.Favorite;
import com.bookstore.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;
import java.util.Optional;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    List<Favorite> findByUser(User user);

    Optional<Favorite> findByUserAndBook(User user, Book book);

    boolean existsByUserAndBook(User user, Book book);

    @Transactional
    @Modifying
    void deleteByUserAndBook(User user, Book book);

    @Transactional
    @Modifying
    void deleteByBook(Book book);
}