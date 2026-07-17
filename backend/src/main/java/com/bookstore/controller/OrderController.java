package com.bookstore.controller;

import com.bookstore.dto.CreateOrderRequest;
import com.bookstore.dto.OrderResponse;
import com.bookstore.entity.User;
import com.bookstore.service.OrderService;
import com.bookstore.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customer/orders")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;

    public OrderController(OrderService orderService,
                           UserService userService) {
        this.orderService = orderService;
        this.userService = userService;
    }

    @PostMapping("/checkout")
    public OrderResponse checkout(Authentication authentication,
                                  @RequestBody CreateOrderRequest request) {
        User user = userService.getCurrentUser(authentication);
        return orderService.checkout(user, request);
    }

    @GetMapping
    public List<OrderResponse> getMyOrders(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return orderService.getUserOrders(user);
    }
}