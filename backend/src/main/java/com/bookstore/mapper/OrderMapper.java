package com.bookstore.mapper;

import com.bookstore.dto.OrderItemResponse;
import com.bookstore.dto.OrderResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.Order;
import com.bookstore.entity.OrderItem;
import com.bookstore.entity.User;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class OrderMapper {

    public OrderResponse toResponse(Order order) {
        User user = order.getUser();

        String customerName = null;
        String customerEmail = null;
        Long userId = null;

        if (user != null) {
            userId = user.getId();
            customerEmail = user.getEmail();
            customerName = ((user.getFirstName() != null ? user.getFirstName() : "") + " "
                    + (user.getLastName() != null ? user.getLastName() : "")).trim();
        }

        List<OrderItemResponse> items = order.getItems()
                .stream()
                .map(this::toItemResponse)
                .toList();

        return new OrderResponse(
                order.getId(),
                userId,
                customerName,
                customerEmail,
                order.getStatus(),
                order.getTotalPrice(),
                order.getDeliveryService(),
                order.getDeliveryType(),
                order.getDeliveryAddress(),
                order.getStockReserved(),
                order.getCreatedAt(),
                items
        );
    }

    private OrderItemResponse toItemResponse(OrderItem item) {
        Book book = item.getBook();

        Long bookId = null;
        String bookTitle = null;
        String authorName = null;
        String coverImageUrl = null;

        if (book != null) {
            bookId = book.getId();
            bookTitle = book.getTitle();
            authorName = book.getAuthor() != null
                    ? book.getAuthor().getName()
                    : book.getAuthorName();
            coverImageUrl = book.getCoverImageUrl();
        }

        return new OrderItemResponse(
                item.getId(),
                bookId,
                bookTitle,
                authorName,
                coverImageUrl,
                item.getQuantity(),
                item.getPriceAtPurchase()
        );
    }
}