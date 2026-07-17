package com.bookstore.service;

import com.bookstore.dto.OrderResponse;
import com.bookstore.dto.UpdateOrderStatusRequest;
import com.bookstore.entity.Book;
import com.bookstore.entity.Order;
import com.bookstore.entity.OrderItem;
import com.bookstore.entity.OrderStatus;
import com.bookstore.mapper.OrderMapper;
import com.bookstore.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class OrderManagementService {
    private final OrderRepository orderRepository;
    private final OrderMapper orderMapper;

    public OrderManagementService(OrderRepository orderRepository,
                                  OrderMapper orderMapper) {
        this.orderRepository = orderRepository;
        this.orderMapper = orderMapper;
    }

    public List<OrderResponse> getAllOrders() {
        return orderRepository.findAll()
                .stream()
                .map(orderMapper::toResponse)
                .toList();
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long id, UpdateOrderStatusRequest request) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Замовлення не знайдено"));

        OrderStatus newStatus = request.getStatus();

        if (newStatus == null) {
            throw new RuntimeException("Статус замовлення не вказано");
        }

        boolean stockAlreadyReserved = Boolean.TRUE.equals(order.getStockReserved());

        if (shouldReserveStock(newStatus) && !stockAlreadyReserved) {
            decreaseBooksStock(order);
            order.setStockReserved(true);
        }

        if (shouldReturnStock(newStatus) && stockAlreadyReserved) {
            increaseBooksStock(order);
            order.setStockReserved(false);
        }

        order.setStatus(newStatus);

        return orderMapper.toResponse(orderRepository.save(order));
    }

    private boolean shouldReserveStock(OrderStatus status) {
        return status == OrderStatus.PROCESSING
                || status == OrderStatus.DELIVERING
                || status == OrderStatus.COMPLETED;
    }

    private boolean shouldReturnStock(OrderStatus status) {
        return status == OrderStatus.CANCELLED
                || status == OrderStatus.NEW;
    }

    private void decreaseBooksStock(Order order) {
        for (OrderItem item : order.getItems()) {
            Book book = item.getBook();

            if (book == null) {
                continue;
            }

            int currentStock = book.getStockQuantity() != null
                    ? book.getStockQuantity()
                    : 0;

            int newStock = currentStock - item.getQuantity();

            if (newStock < 0) {
                throw new RuntimeException("Недостатньо книг на складі: " + book.getTitle());
            }

            book.setStockQuantity(newStock);
        }
    }

    private void increaseBooksStock(Order order) {
        for (OrderItem item : order.getItems()) {
            Book book = item.getBook();

            if (book == null) {
                continue;
            }

            int currentStock = book.getStockQuantity() != null
                    ? book.getStockQuantity()
                    : 0;

            book.setStockQuantity(currentStock + item.getQuantity());
        }
    }
}
