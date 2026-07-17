import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getFavorites } from "../api/favorites"
import { getBookRating } from "../api/books"
import type { SimilarBook } from "../types/book"
import ProfileLayout from "../components/ProfileLayout"
import BookCard from "../components/BookCard"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

type FavoriteBook = SimilarBook & {
  rating?: number
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([])

  const { message, messageType, showMessage } = useMessage()

  const loadFavorites = async () => {
    try {
      const data = await getFavorites()

      const booksWithRatings = await Promise.all(
        data.map(async (book: SimilarBook) => {
          try {
            const rating = await getBookRating(String(book.id))
            return { ...book, rating }
          } catch {
            return { ...book, rating: 0 }
          }
        })
      )

      setFavorites(booksWithRatings)
    } catch {
      showMessage("Не вдалося завантажити список бажаного", "error")
    }
  }

  useEffect(() => {
    loadFavorites()
  }, [])

  return (
    <ProfileLayout>
      <h1 className="favorites-title">
        Улюблені
      </h1>

      <Message text={message} type={messageType} />

      {favorites.length === 0 ? (
        <div className="card">
          <p>У списку бажаного поки немає книг</p>
          <Link to="/books">Перейти до каталогу</Link>
        </div>
      ) : (
        <div className="favorites-books-grid">
          {favorites.map((book) => (
            <BookCard
              key={book.id}
              book={{
                id: book.id,
                title: book.title,
                price: book.price,
                coverImageUrl: book.coverImageUrl,
                rating: book.rating,

                authorName: book.authorName || "Автор не вказаний",

                author: {
                  id: 0,
                  name: book.authorName || "Автор не вказаний",
                },

                isbn: "",
                stockQuantity: 0,
                language: "",
                publisher: "",
                publicationYear: 0,
                pageCount: 0,
                description: "",
                categories: [],
              }}
              onRemoveFromFavorites={(bookId) => {
                setFavorites((prev) =>
                  prev.filter((book) => book.id !== bookId)
                )
              }}
            />
          ))}
        </div>
      )}
    </ProfileLayout>
  )
}