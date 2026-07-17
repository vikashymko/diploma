import { useEffect, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import { getAuthorById, getBooksByAuthor } from "../api/authors"
import type { Author, Book } from "../types/book"
import { getBookRating } from "../api/books"
import BookCard from "../components/BookCard"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

type BookWithRating = Book & {
  rating?: number
}

export default function AuthorPage() {
  const { id } = useParams()
  const location = useLocation()

  const fromBook = location.state as
    | {
        fromBookId?: number
        fromBookTitle?: string
      }
    | null

  const [author, setAuthor] = useState<Author | null>(null)
  const [books, setBooks] = useState<BookWithRating[]>([])

  const { message, messageType, showMessage } = useMessage()

  useEffect(() => {
    if (!id) return

    getAuthorById(id)
      .then(setAuthor)
      .catch((err) => {
        console.error(err)
        showMessage("Не вдалося завантажити автора", "error")
      })

    getBooksByAuthor(id)
      .then(async (data) => {
        const booksWithRatings = await Promise.all(
          data.map(async (book) => {
            try {
              const rating = await getBookRating(String(book.id))

              return {
                ...book,
                rating,
              }
            } catch {
              return {
                ...book,
                rating: 0,
              }
            }
          })
        )

        setBooks(booksWithRatings)
      })
      .catch(console.error)
  }, [id])

  if (message) {
    return (
      <div className="author-page-message">
        <Message text={message} type={messageType} />
      </div>
    )
  }

  if (!author) {
    return <p className="author-page-message">Завантаження...</p>
  }

  return (
    <div className="author-page">
      <nav className="breadcrumbs">
        <Link to="/books">Каталог</Link>

        {fromBook?.fromBookId && fromBook?.fromBookTitle && (
          <>
            <span>›</span>

            <Link to={`/books/${fromBook.fromBookId}`}>
              {fromBook.fromBookTitle}
            </Link>
          </>
        )}

        <span>›</span>
        <span>{author.name}</span>
      </nav>

      <section className="author-hero-card">
        {author.photoUrl ? (
          <img
            src={author.photoUrl}
            alt={author.name}
            className="author-page-photo"
          />
        ) : (
          <div className="author-page-photo-placeholder">
            {author.name.charAt(0)}
          </div>
        )}

        <div className="author-page-info">
          <h1>{author.name}</h1>

          <p>{author.bio || "Біографію автора поки не додано."}</p>
        </div>
      </section>

      <section className="author-books-section">
        <div className="author-books-header">
          <h2>Книги автора</h2>

          <span>{books.length} книг</span>
        </div>

        {books.length === 0 ? (
          <p>Книг цього автора поки немає</p>
        ) : (
          <div className="author-books-grid">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}