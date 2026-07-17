package com.bookstore.controller;

import com.bookstore.dto.OrderResponse;
import com.bookstore.dto.UpdateOrderStatusRequest;
import com.bookstore.service.OrderManagementService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/manager")
public class OrderManagementController {

    private final OrderManagementService orderManagementService;

    public OrderManagementController(OrderManagementService orderManagementService) {
        this.orderManagementService = orderManagementService;
    }

    @GetMapping("/dashboard")
    public String dashboard() {
        return "Доступ до менеджерської панелі дозволено";
    }

    @GetMapping("/orders")
    public List<OrderResponse> getAllOrders() {
        return orderManagementService.getAllOrders();
    }

    @PutMapping("/orders/{id}/status")
    public OrderResponse updateOrderStatus(@PathVariable Long id,
                                           @RequestBody UpdateOrderStatusRequest request) {
        return orderManagementService.updateOrderStatus(id, request);
    }
}