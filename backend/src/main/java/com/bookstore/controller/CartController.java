package com.bookstore.controller;

import com.bookstore.dto.AddToCartRequest;
import com.bookstore.dto.CartResponse;
import com.bookstore.dto.UpdateCartItemRequest;
import com.bookstore.entity.User;
import com.bookstore.service.CartService;
import com.bookstore.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/customer/cart")
public class CartController {

    private final CartService cartService;
    private final UserService userService;

    public CartController(CartService cartService,
                          UserService userService) {
        this.cartService = cartService;
        this.userService = userService;
    }

    @GetMapping
    public CartResponse getCart(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return cartService.getCart(user);
    }

    @PostMapping("/add")
    public CartResponse addToCart(@Valid @RequestBody AddToCartRequest request,
                                  Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return cartService.addToCart(user, request);
    }

    @PutMapping("/items/{cartItemId}")
    public CartResponse updateQuantity(@PathVariable Long cartItemId,
                                       @Valid @RequestBody UpdateCartItemRequest request,
                                       Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return cartService.updateQuantity(user, cartItemId, request);
    }

    @DeleteMapping("/items/{itemId}")
    public CartResponse removeItem(@PathVariable Long itemId,
                                   Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return cartService.removeItem(user, itemId);
    }
}