package com.bookstore.repository;

import com.bookstore.entity.Order;
import com.bookstore.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.math.BigDecimal;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {

    List<Order> findByUser(User user);

    @Query("""
        SELECT DISTINCT c.id
        FROM Order o
        JOIN o.items oi
        JOIN oi.book.categories c
        WHERE o.user.id = :userId
        AND oi.book.deleted = false
    """)
    List<Long> findUserCategoryIds(Long userId);

    @Query("""
        SELECT oi.book.id
        FROM OrderItem oi
        WHERE oi.book.deleted = false
        GROUP BY oi.book.id
        ORDER BY SUM(oi.quantity) DESC
    """)
    List<Long> findPopularBookIds();

    @Query("SELECT COALESCE(SUM(o.totalPrice), 0) FROM Order o")
    BigDecimal getTotalSales();

    @Query("""
        SELECT DISTINCT oi.book.id
        FROM Order o
        JOIN o.items oi
        WHERE o.user.id = :userId
        AND oi.book.deleted = false
    """)
    List<Long> findPurchasedBookIds(Long userId);
}