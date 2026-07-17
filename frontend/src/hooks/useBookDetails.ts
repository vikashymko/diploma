import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getBookById, getBookRating, getSimilarBooks } from "../api/books"
import { addToCart } from "../api/cart"
import { addFavorite, removeFavorite } from "../api/favorites"
import { createReview, getBookReviews } from "../api/reviews"
import type { Book, SimilarBook } from "../types/book"
import type { Review } from "../types/review"
import useMessage from "./useMessage"

export default function useBookDetails(id?: string) {
  const navigate = useNavigate()

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const isAdminOrManager =
    user?.roles?.includes("ADMIN") || user?.roles?.includes("MANAGER")

  const favoriteStorageKey = user
    ? `favorites_${user.userId || user.id || user.email}`
    : ""

  const [book, setBook] = useState<Book | null>(null)
  const [similarBooks, setSimilarBooks] = useState<SimilarBook[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [rating, setRating] = useState(0)

  const [isFavorite, setIsFavorite] = useState(false)

  const [reviewRating, setReviewRating] = useState("5")
  const [reviewComment, setReviewComment] = useState("")

  const errorMessage = useMessage()
  const cartMessage = useMessage()
  const favoriteMessage = useMessage()
  const reviewMessage = useMessage()

  useEffect(() => {
    if (!id) return

    getBookById(id)
      .then(setBook)
      .catch(() =>
        errorMessage.showMessage(
          "Не вдалося завантажити книгу",
          "error"
        )
      )

    getSimilarBooks(id)
      .then(setSimilarBooks)
      .catch(console.error)

    getBookRating(id)
      .then(setRating)
      .catch(console.error)

    getBookReviews(id)
      .then(setReviews)
      .catch(console.error)
  }, [id])

  useEffect(() => {
    if (!book || !user) {
      setIsFavorite(false)
      return
    }

    const favorites = JSON.parse(
      localStorage.getItem(favoriteStorageKey) || "[]"
    )

    setIsFavorite(favorites.includes(book.id))
  }, [book, user, favoriteStorageKey])

  const handleAddToCart = async () => {
    if (!book) return

    if (!user) {
      navigate("/login")
      return
    }

    try {
      await addToCart(book.id, 1)
      window.dispatchEvent(new Event("cart-updated"))
      cartMessage.showMessage("Книгу додано в кошик", "success")
    } catch {
      errorMessage.showMessage(
        "Не вдалося додати книгу в кошик",
        "error"
      )
    }
  }

  const handleAddFavorite = async () => {
    if (!book) return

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
          (favoriteId: number) => favoriteId !== book.id
        )

        localStorage.setItem(
          favoriteStorageKey,
          JSON.stringify(updatedFavorites)
        )

        setIsFavorite(false)
        favoriteMessage.showMessage(
          "Книгу прибрано з улюблених",
          "success"
        )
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
        favoriteMessage.showMessage(
          "Книгу додано в улюблені ❤️",
          "success"
        )
      }

      window.dispatchEvent(new Event("favorites-updated"))
    } catch {
      errorMessage.showMessage(
        "Не вдалося оновити улюблені",
        "error"
      )
    }
  }

  const handleCreateReview = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!book) return

    try {
      await createReview(book.id, Number(reviewRating), reviewComment)

      setReviewComment("")
      setReviewRating("5")

      reviewMessage.showMessage("Відгук додано", "success")

      setReviews(await getBookReviews(String(book.id)))
      setRating(await getBookRating(String(book.id)))
    } catch {
      errorMessage.showMessage(
        "Не вдалося додати відгук. Можливо, ви вже залишали відгук або не увійшли.",
        "error"
      )
    }
  }

  return {
    book,
    similarBooks,
    reviews,
    rating,

    isFavorite,
    isAdminOrManager,

    reviewRating,
    setReviewRating,
    reviewComment,
    setReviewComment,

    error: errorMessage.message,
    message: cartMessage.message,
    favoriteMessage: favoriteMessage.message,
    reviewMessage: reviewMessage.message,

    handleAddToCart,
    handleAddFavorite,
    handleCreateReview,
  }
}