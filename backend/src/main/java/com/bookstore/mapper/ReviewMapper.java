package com.bookstore.mapper;

import com.bookstore.dto.ReviewResponse;
import com.bookstore.entity.Review;
import com.bookstore.entity.User;
import org.springframework.stereotype.Component;

@Component
public class ReviewMapper {

    public ReviewResponse toResponse(Review review) {
        User user = review.getUser();

        return new ReviewResponse(
                review.getId(),
                review.getRating(),
                review.getComment(),

                user != null ? user.getId() : null,
                user != null ? user.getFirstName() : null,
                user != null ? user.getLastName() : null,
                user != null ? user.getEmail() : null,

                review.getCreatedAt()
        );
    }
}