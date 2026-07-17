package com.bookstore.dto;

import java.util.List;

public class CartResponse {

    private Long id;
    private List<CartItemResponse> items;

    public CartResponse(Long id, List<CartItemResponse> items) {
        this.id = id;
        this.items = items;
    }

    public Long getId() {
        return id;
    }

    public List<CartItemResponse> getItems() {
        return items;
    }
}