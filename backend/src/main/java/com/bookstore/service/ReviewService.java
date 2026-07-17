package com.bookstore.service;

import com.bookstore.dto.ReviewResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.Review;
import com.bookstore.entity.User;
import com.bookstore.mapper.ReviewMapper;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final BookRepository bookRepository;
    private final ReviewMapper reviewMapper;

    public ReviewService(ReviewRepository reviewRepository,
                         BookRepository bookRepository,
                         ReviewMapper reviewMapper) {
        this.reviewRepository = reviewRepository;
        this.bookRepository = bookRepository;
        this.reviewMapper = reviewMapper;
    }

    public List<ReviewResponse> getReviewsByBook(Long bookId) {
        return reviewRepository.findByBookIdOrderByCreatedAtDesc(bookId)
                .stream()
                .map(reviewMapper::toResponse)
                .toList();
    }

    public Double getAverageRating(Long bookId) {
        Double rating = reviewRepository.getAverageRating(bookId);
        return rating != null ? rating : 0.0;
    }

    public ReviewResponse createReview(Long bookId,
                                       Review review,
                                       User user) {

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        review.setBook(book);
        review.setUser(user);
        review.setCreatedAt(LocalDateTime.now());

        return reviewMapper.toResponse(
                reviewRepository.save(review)
        );
    }

    public void deleteReview(Long reviewId, User user) {
        Review review = reviewRepository.findById(reviewId)
                .orElseThrow(() -> new RuntimeException("Review not found"));

        boolean isOwner = review.getUser() != null
                && review.getUser().getId().equals(user.getId());

        boolean isAdminOrManager = hasRole(user, "ADMIN")
                || hasRole(user, "MANAGER");

        if (!isOwner && !isAdminOrManager) {
            throw new RuntimeException("Немає прав на видалення цього відгуку");
        }

        reviewRepository.delete(review);
    }

    private boolean hasRole(User user, String roleName) {
        return user.getRoles()
                .stream()
                .anyMatch(role -> role.getName().equals(roleName));
    }
}