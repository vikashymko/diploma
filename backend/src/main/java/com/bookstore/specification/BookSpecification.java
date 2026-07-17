package com.bookstore.specification;

import com.bookstore.entity.Book;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class BookSpecification {

    public static Specification<Book> hasSearch(String search) {
        return (root, query, cb) -> {
            if (search == null || search.trim().isEmpty()) {
                return cb.conjunction();
            }

            String searchPattern = "%" + search.toLowerCase() + "%";

            var authorJoin = root.join("author", jakarta.persistence.criteria.JoinType.LEFT);

            return cb.or(
                    cb.like(cb.lower(root.get("title")), searchPattern),
                    cb.like(cb.lower(root.get("description")), searchPattern),
                    cb.like(cb.lower(root.get("isbn")), searchPattern),
                    cb.like(cb.lower(root.get("authorName")), searchPattern),
                    cb.like(cb.lower(authorJoin.get("name")), searchPattern)
            );
        };
    }

    public static Specification<Book> hasCategory(Long categoryId) {
        return (root, query, cb) -> {
            if (categoryId == null) {
                return cb.conjunction();
            }

            query.distinct(true);
            return cb.equal(root.join("categories").get("id"), categoryId);
        };
    }

    public static Specification<Book> hasAuthor(Long authorId) {
        return (root, query, cb) -> {
            if (authorId == null) {
                return cb.conjunction();
            }

            return cb.equal(root.get("author").get("id"), authorId);
        };
    }

    public static Specification<Book> priceGreaterThanOrEqual(BigDecimal minPrice) {
        return (root, query, cb) -> {
            if (minPrice == null) {
                return cb.conjunction();
            }

            return cb.greaterThanOrEqualTo(root.get("price"), minPrice);
        };
    }

    public static Specification<Book> priceLessThanOrEqual(BigDecimal maxPrice) {
        return (root, query, cb) -> {
            if (maxPrice == null) {
                return cb.conjunction();
            }

            return cb.lessThanOrEqualTo(root.get("price"), maxPrice);
        };
    }

    public static Specification<Book> isNotDeleted() {
        return (root, query, cb) -> cb.or(
                cb.isFalse(root.get("deleted")),
                cb.isNull(root.get("deleted"))
        );
    }
}
