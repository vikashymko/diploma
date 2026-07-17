package com.bookstore.repository;

import com.bookstore.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface BookRepository extends JpaRepository<Book, Long>, JpaSpecificationExecutor<Book> {

    List<Book> findByAuthorId(Long authorId);

    List<Book> findByDeletedFalse();
    List<Book> findByIdInAndDeletedFalse(List<Long> ids);
    List<Book> findByAuthorIdAndIdNotAndDeletedFalse(Long authorId, Long bookId);
    List<Book> findBySeriesIgnoreCaseAndIdNotAndDeletedFalse(String series, Long bookId);

    @org.springframework.data.jpa.repository.Query("""
        SELECT DISTINCT b
        FROM Book b
        JOIN b.categories c
        WHERE c.id = :categoryId AND b.id <> :bookId
    """)
    List<Book> findByCategoryIdAndIdNot(Long categoryId, Long bookId);

    @Query("""
        SELECT DISTINCT b
        FROM Book b
        JOIN b.categories c
        LEFT JOIN FETCH b.author
        WHERE c.id IN :categoryIds
        AND b.id <> :bookId
        AND b.deleted = false
    """)
    List<Book> findSimilarBooksByCategories(
            @Param("categoryIds") List<Long> categoryIds,
            @Param("bookId") Long bookId
    );

    @Query("""
        SELECT DISTINCT b
        FROM Book b
        JOIN b.categories c
        LEFT JOIN FETCH b.author
        WHERE c.id IN :categoryIds
        AND b.deleted = false
    """)
    List<Book> findRecommendedBooksByCategories(@Param("categoryIds") List<Long> categoryIds);

    List<Book> findByAuthorIdAndIdNot(Long authorId, Long bookId);
}