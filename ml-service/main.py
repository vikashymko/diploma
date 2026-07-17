from fastapi import FastAPI
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
)

logger = logging.getLogger("recommendation-service")

app = FastAPI(title="Neural Book Recommendation Service")

logger.info("Завантаження моделі рекомендацій...")
model = SentenceTransformer("sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2")
logger.info("Модель рекомендацій успішно завантажена")


class BookData(BaseModel):
    id: int
    title: str
    author: str | None = ""
    category: str | None = ""
    description: str | None = ""
    language: str | None = ""


class RecommendationRequest(BaseModel):
    books: list[BookData]
    interested_book_ids: list[int]
    limit: int

@app.get("/")
def health_check():
    return {"status": "ML-Recommendation service is running"}

@app.post("/recommendations")
def recommend_books(request: RecommendationRequest):
    logger.info("Отримано запит на формування рекомендацій")
    logger.info("Кількість книг у каталозі: %s", len(request.books))
    logger.info("Кількість книг, які зацікавили користувача: %s", len(request.interested_book_ids))
    logger.info("ID книг, які зацікавили користувача: %s", request.interested_book_ids)
    logger.info("Ліміт рекомендацій: %s", request.limit)

    books = request.books
    
    if not books:
        logger.warning("Рекомендації не сформовано: каталог книг порожній")
        return []

    if not request.interested_book_ids:
        logger.warning("Рекомендації не сформовано: немає книг, які зацікавили користувача")
        return []

    book_texts = [
        f"Назва: {book.title}. Автор: {book.author or ''}. "
        f"Категорії: {book.category or ''}. Опис: {book.description or ''}"
        for book in books
    ]

    logger.info("Побудова векторних представлень книг...")

    embeddings = model.encode(book_texts, normalize_embeddings=True)

    logger.info("Векторні представлення книг побудовано")

    interested_indexes = [
        index for index, book in enumerate(books)
        if book.id in request.interested_book_ids
    ]

    if not interested_indexes:
        logger.warning("Рекомендації не сформовано: книги, які зацікавили користувача, не знайдені в доступному каталозі")
        return [] 

    logger.info("Формування вектора вподобань користувача...")

    user_vector = np.mean(embeddings[interested_indexes], axis=0).reshape(1, -1)

    logger.info("Обчислення косинусної подібності між вектором вподобань користувача та книгами каталогу...")

    similarities = cosine_similarity(user_vector, embeddings).flatten()

    recommendations = []

    for index, score in sorted(
        enumerate(similarities),
        key=lambda item: item[1],
        reverse=True
    ):
        book = books[index]

        if book.id in request.interested_book_ids:
            continue

        recommendations.append({
            "id": book.id,
            "title": book.title,
            "score": float(score)
        })

        if len(recommendations) >= request.limit:
            break

    logger.info("Сформовано рекомендацій: %s", len(recommendations))

    for item in recommendations:
        logger.info(
            "Рекомендовано книгу: ID=%s | Назва='%s' | Подібність=%.4f",
            item["id"],
            item["title"],
            item["score"],
        )

    logger.info("Запит на формування рекомендацій успішно оброблено")

    return recommendations
