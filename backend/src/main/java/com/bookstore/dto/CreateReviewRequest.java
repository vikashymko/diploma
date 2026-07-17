package com.bookstore.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class CreateReviewRequest {

    @NotNull(message = "Книга обовʼязкова")
    private Long bookId;

    @Min(value = 1, message = "Оцінка має бути від 1")
    @Max(value = 5, message = "Оцінка має бути до 5")
    private int rating;

    @Size(max = 1000, message = "Коментар не може бути довшим за 1000 символів")
    private String comment;

    public Long getBookId() { return bookId; }
    public int getRating() { return rating; }
    public String getComment() { return comment; }

    public void setBookId(Long bookId) { this.bookId = bookId; }
    public void setRating(int rating) { this.rating = rating; }
    public void setComment(String comment) { this.comment = comment; }
}