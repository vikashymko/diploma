package com.bookstore.dto;

import java.math.BigDecimal;

public class BookShortResponse {

    private Long id;
    private String title;
    private BigDecimal price;
    private String coverImageUrl;
    private Integer stockQuantity;
    private String authorName;
    private String categoryName;

    public BookShortResponse(
            Long id,
            String title,
            BigDecimal price,
            String coverImageUrl,
            Integer stockQuantity,
            String authorName,
            String categoryName
    ) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.coverImageUrl = coverImageUrl;
        this.stockQuantity = stockQuantity;
        this.authorName = authorName;
        this.categoryName = categoryName;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public String getCoverImageUrl() {
        return coverImageUrl;
    }

    public Integer getStockQuantity() {
        return stockQuantity;
    }

    public String getAuthorName() {
        return authorName;
    }

    public String getCategoryName() {
        return categoryName;
    }
}