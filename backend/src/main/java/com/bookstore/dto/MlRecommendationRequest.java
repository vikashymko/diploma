package com.bookstore.dto;

import java.util.List;

public class MlRecommendationRequest {
    public List<MlBookData> books;
    public List<Long> interested_book_ids;
    public int limit;

    public MlRecommendationRequest(List<MlBookData> books, List<Long> interestedBookIds, int limit) {
        this.books = books;
        this.interested_book_ids = interestedBookIds;
        this.limit = limit;
    }
}