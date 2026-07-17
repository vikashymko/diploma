import BookCard from "../BookCard"
import type { Book, SimilarBook } from "../../types/book"

type SimilarBooksSectionProps = {
  similarBooks: SimilarBook[]
}

export default function SimilarBooksSection({
  similarBooks,
}: SimilarBooksSectionProps) {
  return (
    <div className="book-details-section">
      <h2 className="similar-books-title">
        Схожі книги
      </h2>

      {similarBooks.length === 0 && (
        <p>Схожих книг поки немає</p>
      )}

      <div className="similar-books-grid">
        {similarBooks.map((similarBook) => {
          const bookForCard: Book = {
            id: similarBook.id,
            title: similarBook.title,
            price: similarBook.price,
            coverImageUrl: similarBook.coverImageUrl,
            authorName: similarBook.authorName,
            rating: similarBook.rating,

            isbn: "",
            stockQuantity: 1,
            language: "",
            publisher: "",
            publicationYear: 0,
            pageCount: 0,
            categories: [],
            description: "",
            series: "",
            coverType: "",
            author: null,
          }

          return (
            <BookCard
              key={similarBook.id}
              book={bookForCard}
            />
          )
        })}
      </div>
    </div>
  )
}