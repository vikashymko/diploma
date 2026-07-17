package com.bookstore.service;

import com.bookstore.dto.MlBookData;
import com.bookstore.dto.MlRecommendationRequest;
import com.bookstore.dto.MlRecommendationResponse;
import com.bookstore.dto.SimilarBookResponse;
import com.bookstore.entity.Book;
import com.bookstore.entity.User;
import com.bookstore.mapper.BookMapper;
import com.bookstore.repository.BookRepository;
import com.bookstore.repository.CartRepository;
import com.bookstore.repository.FavoriteRepository;
import com.bookstore.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.ArrayList;
import java.util.List;

@Service
public class MlRecommendationService {
    private final BookRepository bookRepository;
    private final FavoriteRepository favoriteRepository;
    private final OrderRepository orderRepository;
    private final CartRepository cartRepository;
    private final ReviewService reviewService;
    private final BookMapper bookMapper;
    private final WebClient webClient;

    public MlRecommendationService(BookRepository bookRepository,
                                   FavoriteRepository favoriteRepository,
                                   OrderRepository orderRepository,
                                   CartRepository cartRepository,
                                   ReviewService reviewService,
                                   BookMapper bookMapper,
                                   @Value("${ml.service.url}") String mlServiceUrl) {
        this.bookRepository = bookRepository;
        this.favoriteRepository = favoriteRepository;
        this.orderRepository = orderRepository;
        this.cartRepository = cartRepository;
        this.reviewService = reviewService;
        this.bookMapper = bookMapper;
        this.webClient = WebClient.builder()
                .baseUrl(mlServiceUrl)
                .build();
    }

    public List<SimilarBookResponse> getMlRecommendations(User user) {
        List<Book> allBooks = bookRepository.findByDeletedFalse();

        List<Long> favoriteBookIds = favoriteRepository.findByUser(user)
                .stream()
                .map(favorite -> favorite.getBook().getId())
                .toList();

        List<Long> purchasedBookIds = orderRepository.findPurchasedBookIds(user.getId());

        List<Long> cartBookIds = cartRepository.findByUser(user)
                .map(cart -> cart.getItems()
                        .stream()
                        .map(item -> item.getBook().getId())
                        .toList())
                .orElse(List.of());

        List<Long> interestedBookIds = new ArrayList<>();

        interestedBookIds.addAll(favoriteBookIds);
        interestedBookIds.addAll(purchasedBookIds);
        interestedBookIds.addAll(cartBookIds);

        interestedBookIds = interestedBookIds.stream()
                .distinct()
                .toList();

        if (interestedBookIds.isEmpty()) {
            return List.of();
        }

        List<MlBookData> books = allBooks.stream()
                .map(book -> new MlBookData(
                        book.getId(),
                        book.getTitle(),
                        bookMapper.getAuthorName(book),
                        book.getLanguage(),
                        bookMapper.getCategoryNames(book),
                        book.getDescription()
                ))
                .toList();

        MlRecommendationRequest request = new MlRecommendationRequest(books, interestedBookIds, 10);

        List<MlRecommendationResponse> mlResponses = webClient.post()
                .uri("/recommendations")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(new ParameterizedTypeReference<List<MlRecommendationResponse>>() {})
                .block();

        if (mlResponses == null) {
            return List.of();
        }

        List<Long> recommendedIds = mlResponses.stream()
                .map(response -> response.id)
                .toList();

        List<Book> recommendedBooks = bookRepository.findByIdInAndDeletedFalse(recommendedIds);

        return recommendedIds.stream()
                .flatMap(id -> recommendedBooks.stream()
                        .filter(book -> book.getId().equals(id))
                        .findFirst()
                        .stream())
                .map(book -> bookMapper.toSimilarBookResponse(book, getAverageRating(book)))
                .toList();
    }

    private Double getAverageRating(Book book) {
        return reviewService.getAverageRating(book.getId());
    }
}
