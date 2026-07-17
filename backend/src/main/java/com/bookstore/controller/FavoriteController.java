package com.bookstore.controller;

import com.bookstore.dto.SimilarBookResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.Category;
import com.bookstore.entity.Favorite;
import com.bookstore.entity.User;
import com.bookstore.repository.*;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/customer/favorites")
public class FavoriteController {

    private final FavoriteRepository favoriteRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    private final ReviewRepository reviewRepository;

    public FavoriteController(FavoriteRepository favoriteRepository,
                              CartItemRepository cartItemRepository,
                              UserRepository userRepository,
                              BookRepository bookRepository,
                              ReviewRepository reviewRepository) {
        this.favoriteRepository = favoriteRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.bookRepository = bookRepository;
        this.reviewRepository = reviewRepository;
    }

    @GetMapping
    public List<SimilarBookResponse> getFavorites(Authentication authentication) {
        User user = getCurrentUser(authentication);

        return favoriteRepository.findByUser(user)
                .stream()
                .map(Favorite::getBook)
                .filter(book -> book.getDeleted() == null || !book.getDeleted())
                .map(this::toBookResponse)
                .toList();
    }

    @PostMapping("/{bookId}")
    public List<SimilarBookResponse> addToFavorites(@PathVariable Long bookId,
                                                    Authentication authentication) {
        User user = getCurrentUser(authentication);

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        if (book.getDeleted() != null && book.getDeleted()) {
            throw new RuntimeException("Book is deleted");
        }

        if (!favoriteRepository.existsByUserAndBook(user, book)) {
            Favorite favorite = new Favorite();
            favorite.setUser(user);
            favorite.setBook(book);
            favoriteRepository.save(favorite);
        }

        return getFavorites(authentication);
    }

    @DeleteMapping("/{bookId}")
    public List<SimilarBookResponse> removeFromFavorites(@PathVariable Long bookId,
                                                         Authentication authentication) {
        User user = getCurrentUser(authentication);

        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        favoriteRepository.deleteByUserAndBook(user, book);

        return getFavorites(authentication);
    }

    private User getCurrentUser(Authentication authentication) {
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    private SimilarBookResponse toBookResponse(Book book) {
        return new SimilarBookResponse(
                book.getId(),
                book.getTitle(),
                book.getPrice(),
                book.getCoverImageUrl(),
                book.getAuthor() != null
                        ? book.getAuthor().getName()
                        : book.getAuthorName(),
                getCategoryNames(book),
                getAverageRating(book)
        );
    }

    private String getCategoryNames(Book book) {
        Set<Category> categories = book.getCategories();

        if (categories == null || categories.isEmpty()) {
            return null;
        }

        return categories.stream()
                .map(Category::getName)
                .filter(name -> name != null && !name.isBlank())
                .reduce((first, second) -> first + ", " + second)
                .orElse(null);
    }

    private Double getAverageRating(Book book) {
        Double rating = reviewRepository.getAverageRating(book.getId());
        return rating != null ? rating : 0.0;
    }
}