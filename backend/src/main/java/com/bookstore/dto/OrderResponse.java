package com.bookstore.dto;

import com.bookstore.entity.OrderStatus;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public class OrderResponse {
    private Long id;
    private Long userId;
    private String customerName;
    private String customerEmail;
    private OrderStatus status;
    private BigDecimal totalPrice;
    private String deliveryService;
    private String deliveryType;
    private String deliveryAddress;
    private Boolean stockReserved;
    private LocalDateTime createdAt;
    private List<OrderItemResponse> items;

    public OrderResponse(Long id,
                         Long userId,
                         String customerName,
                         String customerEmail,
                         OrderStatus status,
                         BigDecimal totalPrice,
                         String deliveryService,
                         String deliveryType,
                         String deliveryAddress,
                         Boolean stockReserved,
                         LocalDateTime createdAt,
                         List<OrderItemResponse> items) {
        this.id = id;
        this.userId = userId;
        this.customerName = customerName;
        this.customerEmail = customerEmail;
        this.status = status;
        this.totalPrice = totalPrice;
        this.deliveryService = deliveryService;
        this.deliveryType = deliveryType;
        this.deliveryAddress = deliveryAddress;
        this.stockReserved = stockReserved;
        this.createdAt = createdAt;
        this.items = items;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getCustomerName() {
        return customerName;
    }

    public String getCustomerEmail() {
        return customerEmail;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public BigDecimal getTotalPrice() {
        return totalPrice;
    }

    public String getDeliveryService() {
        return deliveryService;
    }

    public String getDeliveryType() {
        return deliveryType;
    }

    public String getDeliveryAddress() {
        return deliveryAddress;
    }

    public Boolean getStockReserved() {
        return stockReserved;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<OrderItemResponse> getItems() {
        return items;
    }
}