package com.bookstore.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public class AddToCartRequest {

    @NotNull(message = "Книга обовʼязкова")
    private Long bookId;

    @Min(value = 1, message = "Кількість має бути мінімум 1")
    private int quantity;

    public Long getBookId() { return bookId; }
    public int getQuantity() { return quantity; }

    public void setBookId(Long bookId) { this.bookId = bookId; }
    public void setQuantity(int quantity) { this.quantity = quantity; }
}