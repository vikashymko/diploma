package com.bookstore.mapper;

import com.bookstore.dto.BookShortResponse;
import com.bookstore.dto.SimilarBookResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.Category;
import org.springframework.stereotype.Component;

import java.util.Set;
import java.util.stream.Collectors;

@Component
public class BookMapper {

    public String getCategoryNames(Book book) {
        Set<Category> categories = book.getCategories();

        if (categories == null || categories.isEmpty()) {
            return null;
        }

        return categories.stream()
                .map(Category::getName)
                .filter(name -> name != null && !name.isBlank())
                .collect(Collectors.joining(", "));
    }

    public String getAuthorName(Book book) {
        if (book.getAuthor() != null) {
            return book.getAuthor().getName();
        }

        return book.getAuthorName();
    }

    public BookShortResponse toShortResponse(Book book) {
        return new BookShortResponse(
                book.getId(),
                book.getTitle(),
                book.getPrice(),
                book.getCoverImageUrl(),
                book.getStockQuantity(),
                getAuthorName(book),
                getCategoryNames(book)
        );
    }

    public SimilarBookResponse toSimilarBookResponse(Book book, Double rating) {
        return new SimilarBookResponse(
                book.getId(),
                book.getTitle(),
                book.getPrice(),
                book.getCoverImageUrl(),
                getAuthorName(book),
                getCategoryNames(book),
                rating != null ? rating : 0.0
        );
    }
}