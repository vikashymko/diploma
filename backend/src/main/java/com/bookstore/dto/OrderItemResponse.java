package com.bookstore.dto;

import java.math.BigDecimal;

public class OrderItemResponse {
    private Long id;
    private Long bookId;
    private String bookTitle;
    private String authorName;
    private String coverImageUrl;
    private Integer quantity;
    private BigDecimal priceAtPurchase;

    public OrderItemResponse(Long id,
                             Long bookId,
                             String bookTitle,
                             String authorName,
                             String coverImageUrl,
                             Integer quantity,
                             BigDecimal priceAtPurchase) {
        this.id = id;
        this.bookId = bookId;
        this.bookTitle = bookTitle;
        this.authorName = authorName;
        this.coverImageUrl = coverImageUrl;
        this.quantity = quantity;
        this.priceAtPurchase = priceAtPurchase;
    }

    public Long getId() {
        return id;
    }

    public Long getBookId() {
        return bookId;
    }

    public String getBookTitle() {
        return bookTitle;
    }

    public String getAuthorName() { return authorName; }

    public String getCoverImageUrl() {
        return coverImageUrl;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public BigDecimal getPriceAtPurchase() {
        return priceAtPurchase;
    }
}