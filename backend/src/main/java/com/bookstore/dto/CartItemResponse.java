package com.bookstore.dto;

public class CartItemResponse {

    private Long id;
    private int quantity;
    private BookShortResponse book;

    public CartItemResponse(Long id, int quantity, BookShortResponse book) {
        this.id = id;
        this.quantity = quantity;
        this.book = book;
    }

    public Long getId() {
        return id;
    }

    public int getQuantity() {
        return quantity;
    }

    public BookShortResponse getBook() {
        return book;
    }
}