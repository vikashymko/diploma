package com.bookstore.service;

import com.bookstore.entity.Author;
import com.bookstore.entity.Book;
import com.bookstore.repository.AuthorRepository;
import com.bookstore.repository.BookRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class AuthorService {

    private final AuthorRepository authorRepository;
    private final BookRepository bookRepository;

    public AuthorService(AuthorRepository authorRepository,
                         BookRepository bookRepository) {
        this.authorRepository = authorRepository;
        this.bookRepository = bookRepository;
    }

    public List<Author> getAllAuthors() {
        return authorRepository.findByDeletedFalseOrDeletedIsNull();
    }

    public Author getAuthorById(Long id) {
        Author author = authorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Author not found"));

        if (author.getDeleted() != null && author.getDeleted()) {
            throw new RuntimeException("Author not found");
        }

        return author;
    }

    public List<Book> getBooksByAuthor(Long id) {
        return bookRepository.findByAuthorId(id);
    }

    public Author createAuthor(Author author) {
        author.setDeleted(false);
        return authorRepository.save(author);
    }

    public Author updateAuthor(Long id, Author updatedAuthor) {
        Author author = getAuthorById(id);

        author.setName(updatedAuthor.getName());
        author.setBio(updatedAuthor.getBio());
        author.setPhotoUrl(updatedAuthor.getPhotoUrl());

        return authorRepository.save(author);
    }

    @Transactional
    public void deleteAuthor(Long id) {
        Author author = authorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Author not found"));

        author.setDeleted(true);
        authorRepository.save(author);
    }
}