package com.bookstore.controller;

import com.bookstore.dto.ReviewResponse;
import com.bookstore.entity.Review;
import com.bookstore.entity.User;
import com.bookstore.service.ReviewService;
import com.bookstore.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books/{bookId}/reviews")
public class ReviewController {

    private final ReviewService reviewService;
    private final UserService userService;

    public ReviewController(ReviewService reviewService,
                            UserService userService) {
        this.reviewService = reviewService;
        this.userService = userService;
    }

    @GetMapping
    public List<ReviewResponse> getReviewsByBook(@PathVariable Long bookId) {
        return reviewService.getReviewsByBook(bookId);
    }

    @GetMapping("/rating")
    public Double getAverageRating(@PathVariable Long bookId) {
        return reviewService.getAverageRating(bookId);
    }

    @PostMapping
    public ReviewResponse createReview(@PathVariable Long bookId,
                                       @RequestBody Review review,
                                       Authentication authentication) {
        User user = userService.getCurrentUser(authentication);

        return reviewService.createReview(bookId, review, user);
    }

    @DeleteMapping("/{reviewId}")
    public void deleteReview(@PathVariable Long reviewId,
                             Authentication authentication) {
        User user = userService.getCurrentUser(authentication);

        reviewService.deleteReview(reviewId, user);
    }
}