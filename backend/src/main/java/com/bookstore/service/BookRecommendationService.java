package com.bookstore.service;

import com.bookstore.dto.SimilarBookResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.Category;
import com.bookstore.entity.User;
import com.bookstore.mapper.BookMapper;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.OrderRepository;
import com.bookstore.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Set;

@Service
public class BookRecommendationService {

    private final BookRepository bookRepository;
    private final OrderRepository orderRepository;
    private final ReviewService reviewService;
    private final BookMapper bookMapper;

    public BookRecommendationService(BookRepository bookRepository,
                                     OrderRepository orderRepository,
                                     ReviewService reviewService,
                                     BookMapper bookMapper) {
        this.bookRepository = bookRepository;
        this.orderRepository = orderRepository;
        this.reviewService = reviewService;
        this.bookMapper = bookMapper;
    }

    public List<SimilarBookResponse> getSimilarBooks(Long bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        LinkedHashMap<Long, Book> result = new LinkedHashMap<>();

        // 1. Та сама серія
        if (book.getSeries() != null && !book.getSeries().isBlank()) {

            List<Book> seriesBooks =
                    bookRepository.findBySeriesIgnoreCaseAndIdNotAndDeletedFalse(
                            book.getSeries(),
                            book.getId()
                    );

            seriesBooks.forEach(b -> result.put(b.getId(), b));
        }

        // 2. Спільні категорії
        if (book.getCategories() != null && !book.getCategories().isEmpty()) {

            List<Long> categoryIds = book.getCategories()
                    .stream()
                    .map(Category::getId)
                    .toList();

            List<Book> categoryBooks =
                    bookRepository.findSimilarBooksByCategories(
                            categoryIds,
                            book.getId()
                    );

            categoryBooks.forEach(b -> result.put(b.getId(), b));
        }

        // 3. Той самий автор
        if (book.getAuthor() != null) {

            List<Book> authorBooks =
                    bookRepository.findByAuthorIdAndIdNotAndDeletedFalse(
                            book.getAuthor().getId(),
                            book.getId()
                    );

            authorBooks.forEach(b -> result.put(b.getId(), b));
        }

        return result.values()
                .stream()
                .limit(10)
                .map(b -> bookMapper.toSimilarBookResponse(
                        b,
                        reviewService.getAverageRating(b.getId())
                ))
                .toList();
    }

    public List<SimilarBookResponse> getPopularBooks() {
        List<Long> popularBookIds = orderRepository.findPopularBookIds();

        if (popularBookIds == null || popularBookIds.isEmpty()) {
            return List.of();
        }

        return bookRepository.findByIdInAndDeletedFalse(popularBookIds)
                .stream()
                .limit(6)
                .map(this::toSimilarBookResponse)
                .toList();
    }

    public Double getBookRating(Long bookId) {
        return reviewService.getAverageRating(bookId);
    }

    private SimilarBookResponse toSimilarBookResponse(Book book) {
        return bookMapper.toSimilarBookResponse(book, getBookRating(book.getId()));
    }
}