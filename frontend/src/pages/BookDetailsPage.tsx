import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import Message from "../components/Message"
import BookStars from "../components/book/BookStars"
import BookReviewsSection from "../components/book/BookReviewsSection"
import BookImageModal from "../components/book/BookImageModal"
import BookPurchaseCard from "../components/book/BookPurchaseCard"
import BookInfoSection from "../components/book/BookInfoSection"
import SimilarBooksSection from "../components/book/SimilarBooksSection"
import useBookDetails from "../hooks/useBookDetails"

export default function BookDetailsPage() {
  const { id } = useParams()

  const {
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
    error,
    message,
    favoriteMessage,
    reviewMessage,
    handleAddToCart,
    handleAddFavorite,
    handleCreateReview,
  } = useBookDetails(id)

  const [isImageOpen, setIsImageOpen] = useState(false)
  const [imageScale, setImageScale] = useState(1)
  const [showMoreInfo, setShowMoreInfo] = useState(false)

  if (error && !book) {
    return (
      <div className="page">
        <Message text={error} type="error" />
      </div>
    )
  }

  if (!book) {
    return <p className="page">Завантаження...</p>
  }

  return (
    <div className="book-details-page">
      <nav className="breadcrumbs">
        <Link to="/books">Каталог</Link>
        <span>›</span>
        <span>{book.title}</span>
      </nav>

      <div className="book-page-layout">
        <div className="book-details-cover-section">
          <button
            type="button"
            className="book-details-cover-button"
            onClick={() => {
              setImageScale(1)
              setIsImageOpen(true)
            }}
          >
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className="book-details-cover"
            />
          </button>
        </div>

        <div className="book-details-info">
          <div className="book-title-rating-row">
            <h1 className="book-details-title">{book.title}</h1>

            <div className="book-rating-row">
              <div className="book-stars">
                <BookStars value={rating} />
              </div>

              <span className="book-reviews-count">
                💬 {reviews.length}
              </span>
            </div>
          </div>

          <BookInfoSection
            book={book}
            showMoreInfo={showMoreInfo}
            setShowMoreInfo={setShowMoreInfo}
          />
        </div>

        <BookPurchaseCard
          book={book}
          isAdminOrManager={isAdminOrManager}
          isFavorite={isFavorite}
          message={message}
          favoriteMessage={favoriteMessage}
          onAddToCart={handleAddToCart}
          onToggleFavorite={handleAddFavorite}
        />
      </div>

      <BookReviewsSection
        reviews={reviews}
        reviewRating={reviewRating}
        setReviewRating={setReviewRating}
        reviewComment={reviewComment}
        setReviewComment={setReviewComment}
        reviewMessage={reviewMessage}
        handleCreateReview={handleCreateReview}
      />

      <SimilarBooksSection similarBooks={similarBooks} />

      {isImageOpen && (
        <BookImageModal
          imageUrl={book.coverImageUrl}
          title={book.title}
          imageScale={imageScale}
          setImageScale={setImageScale}
          onClose={() => setIsImageOpen(false)}
        />
      )}
    </div>
  )
}