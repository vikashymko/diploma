import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import type { Book } from "../types/book"
import { addToCart } from "../api/cart"
import { addFavorite, removeFavorite } from "../api/favorites"

type BookCardProps = {
  book: Book & {
    rating?: number
    oldPrice?: number
    reviewsCount?: number
  }

  onRemoveFromFavorites?: (bookId: number) => void
}

export default function BookCard({
  book,
  onRemoveFromFavorites,
}: BookCardProps) {
  const navigate = useNavigate()

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const [isFavorite, setIsFavorite] = useState(false)

  const isAdminOrManager =
    user?.roles?.includes("ADMIN") ||
    user?.roles?.includes("MANAGER")

  const favoriteStorageKey = useMemo(() => {
    if (!user) return ""

    return `favorites_${user.userId || user.id || user.email}`
  }, [user])

  useEffect(() => {
    if (!user || !favoriteStorageKey) {
      setIsFavorite(false)
      return
    }

    const favorites = JSON.parse(
      localStorage.getItem(favoriteStorageKey) || "[]"
    )

    setIsFavorite(favorites.includes(book.id))
  }, [book.id, favoriteStorageKey, user])

  const handleAddFavorite = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      navigate("/login")
      return
    }

    try {
      const favorites = JSON.parse(
        localStorage.getItem(favoriteStorageKey) || "[]"
      )

      if (isFavorite) {
        await removeFavorite(book.id)

        const updatedFavorites = favorites.filter(
          (id: number) => id !== book.id
        )

        localStorage.setItem(
          favoriteStorageKey,
          JSON.stringify(updatedFavorites)
        )

        setIsFavorite(false)
        window.dispatchEvent(new Event("favorites-updated"))
        onRemoveFromFavorites?.(book.id)
      } else {
        await addFavorite(book.id)

        if (!favorites.includes(book.id)) {
          favorites.push(book.id)
        }

        localStorage.setItem(
          favoriteStorageKey,
          JSON.stringify(favorites)
        )

        setIsFavorite(true)
        window.dispatchEvent(new Event("favorites-updated"))
      }
    } catch (error) {
      console.error(error)
      alert("Не вдалося оновити улюблені")
    }
  }

  const handleAddToCart = async (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault()
    e.stopPropagation()

    if (!user) {
      navigate("/login")
      return
    }

    try {
      await addToCart(book.id, 1)
      window.dispatchEvent(new Event("cart-updated"))
      alert("Книгу додано в кошик")
    } catch (error) {
      console.error(error)
      alert("Не вдалося додати книгу в кошик")
    }
  }

  return (
    <Link to={`/books/${book.id}`} className="book-card-link">
      <article className="book-card">
        {!isAdminOrManager && (
          <button
            className={`book-favorite-btn ${isFavorite ? "active" : ""}`}
            type="button"
            onClick={handleAddFavorite}
          >
            {isFavorite ? "♥" : "♡"}
          </button>
        )}

        <div className="book-image-wrapper">
          <img
            src={book.coverImageUrl}
            alt={book.title}
            className="book-image"
          />
        </div>

        <div className="book-card-body">
          <div className="book-title-row">
            <h3 className="book-title">{book.title}</h3>

            <div className="book-rating">
              <span className="book-star">★</span>
              <span>{(book.rating ?? 0).toFixed(1)}</span>
            </div>
          </div>

          <div className="book-author">
            {book.author?.id ? (
              <span>
                {book.author?.name || book.authorName || "Автор не вказаний"}
              </span>
            ) : (
              <span>{book.authorName || "Автор не вказаний"}</span>
            )}
          </div>

          <div className="book-bottom">
            <div className="book-price-box">
              {book.oldPrice && (
                <div className="book-old-price">{book.oldPrice} грн</div>
              )}

              <div className="book-price">
                {book.price}
                <span> грн</span>
              </div>
            </div>

            {!isAdminOrManager && (
              <button
                className="book-cart-btn"
                type="button"
                onClick={handleAddToCart}
              >
                🛒
              </button>
            )}
          </div>
        </div>
      </article>
    </Link>
  )
}