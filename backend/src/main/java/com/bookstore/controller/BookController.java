package com.bookstore.controller;

import com.bookstore.dto.SimilarBookResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.User;
import com.bookstore.service.BookRecommendationService;
import com.bookstore.service.BookService;
import com.bookstore.service.MlRecommendationService;
import com.bookstore.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;
    private final BookRecommendationService bookRecommendationService;
    private final MlRecommendationService mlRecommendationService;
    private final UserService userService;

    public BookController(BookService bookService,
                          BookRecommendationService bookRecommendationService,
                          MlRecommendationService mlRecommendationService,
                          UserService userService) {
        this.bookService = bookService;
        this.bookRecommendationService = bookRecommendationService;
        this.mlRecommendationService = mlRecommendationService;
        this.userService = userService;
    }

    @GetMapping
    public List<Book> getAllBooks(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Long authorId,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice
    ) {
        return bookService.getAllBooks(search, categoryId, authorId, minPrice, maxPrice);
    }

    @GetMapping("/{id}")
    public Book getBookById(@PathVariable Long id) {
        return bookService.getBookById(id);
    }

    @PostMapping
    public Book createBook(@Valid @RequestBody Book book) {
        return bookService.createBook(book);
    }

    @PutMapping("/{id}")
    public Book updateBook(@PathVariable Long id,
                           @RequestBody Book updatedBook) {
        return bookService.updateBook(id, updatedBook);
    }

    @DeleteMapping("/{id}")
    public void deleteBook(@PathVariable Long id) {
        bookService.deleteBook(id);
    }

    @GetMapping("/{id}/similar")
    public List<SimilarBookResponse> getSimilarBooks(@PathVariable Long id) {
        return bookRecommendationService.getSimilarBooks(id);
    }

    @GetMapping("/{id}/rating")
    public Double getBookRating(@PathVariable Long id) {
        return bookRecommendationService.getBookRating(id);
    }

    @GetMapping("/popular")
    public List<SimilarBookResponse> getPopularBooks() {
        return bookRecommendationService.getPopularBooks();
    }

    @GetMapping("/ml-recommended")
    public List<SimilarBookResponse> getMlRecommendedBooks(Authentication authentication) {
        if (authentication == null) {
            return List.of();
        }

        User user = userService.getCurrentUser(authentication);
        return mlRecommendationService.getMlRecommendations(user);
    }
}
