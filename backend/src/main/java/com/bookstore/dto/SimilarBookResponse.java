package com.bookstore.dto;

import java.math.BigDecimal;


public class SimilarBookResponse {

    private Long id;
    private String title;
    private BigDecimal price;
    private String coverImageUrl;
    private String authorName;
    private String categories;
    private Double rating;

    public SimilarBookResponse(Long id, String title, BigDecimal price,
                               String coverImageUrl, String authorName, String categories, Double rating) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.coverImageUrl = coverImageUrl;
        this.authorName = authorName;
        this.categories = categories;
        this.rating = rating;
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

    public String getAuthorName() {
        return authorName;
    }

    public String getCategoryName() {
        return categories;
    }

    public Double getRating() {
        return rating;
    }
}