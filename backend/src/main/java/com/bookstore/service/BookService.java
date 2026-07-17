package com.bookstore.service;

import com.bookstore.entity.Author;
import com.bookstore.entity.Book;
import com.bookstore.entity.Cart;
import com.bookstore.entity.Category;
import com.bookstore.repository.*;
import com.bookstore.specification.BookSpecification;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final CategoryRepository categoryRepository;
    private final CartItemRepository cartItemRepository;
    private final FavoriteRepository favoriteRepository;

    public BookService(BookRepository bookRepository,
                       AuthorRepository authorRepository,
                       CategoryRepository categoryRepository,
                       CartItemRepository cartItemRepository,
                       FavoriteRepository favoriteRepository) {
        this.bookRepository = bookRepository;
        this.authorRepository = authorRepository;
        this.categoryRepository = categoryRepository;
        this.cartItemRepository = cartItemRepository;
        this.favoriteRepository = favoriteRepository;
    }

    public List<Book> getAllBooks(String search,
                                  Long categoryId,
                                  Long authorId,
                                  BigDecimal minPrice,
                                  BigDecimal maxPrice) {
        Specification<Book> specification = Specification
                .where(BookSpecification.isNotDeleted())
                .and(BookSpecification.hasSearch(search))
                .and(BookSpecification.hasCategory(categoryId))
                .and(BookSpecification.hasAuthor(authorId))
                .and(BookSpecification.priceGreaterThanOrEqual(minPrice))
                .and(BookSpecification.priceLessThanOrEqual(maxPrice));

        return bookRepository.findAll(specification);
    }

    public Book getBookById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));
    }

    @Transactional
    public Book createBook(Book book) {
        setManagedAuthor(book, book);
        book.setCategories(getManagedCategories(book.getCategories()));

        return bookRepository.save(book);
    }

    @Transactional
    public Book updateBook(Long id, Book updatedBook) {
        Book book = getBookById(id);

        book.setTitle(updatedBook.getTitle());
        book.setIsbn(updatedBook.getIsbn());
        book.setPrice(updatedBook.getPrice());
        book.setStockQuantity(updatedBook.getStockQuantity());
        book.setLanguage(updatedBook.getLanguage());
        book.setPublisher(updatedBook.getPublisher());
        book.setPublicationYear(updatedBook.getPublicationYear());
        book.setPageCount(updatedBook.getPageCount());
        book.setSeries(updatedBook.getSeries());
        book.setDescription(updatedBook.getDescription());
        book.setCoverImageUrl(updatedBook.getCoverImageUrl());
        book.setCoverType(updatedBook.getCoverType());

        setManagedAuthor(book, updatedBook);
        book.setCategories(getManagedCategories(updatedBook.getCategories()));

        return bookRepository.save(book);
    }

    @Transactional
    public void deleteBook(Long id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Book not found"));

        cartItemRepository.deleteByBook(book);
        favoriteRepository.deleteByBook(book);

        book.setDeleted(true);
        bookRepository.save(book);
    }

    private void setManagedAuthor(Book targetBook, Book sourceBook) {
        if (sourceBook.getAuthor() != null && sourceBook.getAuthor().getId() != null) {
            Author author = authorRepository.findById(sourceBook.getAuthor().getId())
                    .orElseThrow(() -> new RuntimeException("Author not found"));

            targetBook.setAuthor(author);
            targetBook.setAuthorName(author.getName());
        } else {
            targetBook.setAuthor(null);
        }
    }

    private Set<Category> getManagedCategories(Set<Category> categories) {
        if (categories == null || categories.isEmpty()) {
            return new HashSet<>();
        }

        List<Long> categoryIds = categories.stream()
                .map(Category::getId)
                .filter(id -> id != null)
                .toList();

        return new HashSet<>(categoryRepository.findAllById(categoryIds));
    }
}