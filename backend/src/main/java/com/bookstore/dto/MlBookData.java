package com.bookstore.dto;

public class MlBookData {
    public Long id;
    public String title;
    public String author;
    public String language;
    public String category;
    public String description;

    public MlBookData(Long id, String title, String author, String language, String category, String description) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.language = language;
        this.category = category;
        this.description = description;
    }
}