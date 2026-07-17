import type { Review } from "../../types/review"
import Message from "../Message"
import BookStars from "./BookStars"

type BookReviewsSectionProps = {
  reviews: Review[]
  reviewRating: string
  setReviewRating: React.Dispatch<React.SetStateAction<string>>
  reviewComment: string
  setReviewComment: React.Dispatch<React.SetStateAction<string>>
  reviewMessage: string
  handleCreateReview: (e: React.FormEvent) => Promise<void>
}

export default function BookReviewsSection({
  reviews,
  reviewRating,
  setReviewRating,
  reviewComment,
  setReviewComment,
  reviewMessage,
  handleCreateReview,
}: BookReviewsSectionProps) {
  return (
    <div className="card book-details-section">
      <h2>Відгуки</h2>

      <form
        onSubmit={handleCreateReview}
        className="book-review-form"
      >
        <select
          value={reviewRating}
          onChange={(e) => setReviewRating(e.target.value)}
        >
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        <input
          placeholder="Ваш коментар"
          value={reviewComment}
          onChange={(e) => setReviewComment(e.target.value)}
          className="book-review-input"
        />

        <button type="submit">
          Додати відгук
        </button>
      </form>

      <Message text={reviewMessage} type="success" />

      {reviews.length === 0 ? (
        <p>Відгуків поки немає</p>
      ) : (
        <div className="reviews-list">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="review-item"
            >
              <div className="review-header">
                <div className="review-user-row">
                  <div className="review-stars">
                    <BookStars value={review.rating} />
                  </div>

                  <strong className="review-user-name">
                    {`${review.firstName || ""} ${review.lastName || ""}`.trim() ||
                      review.email ||
                      "Користувач"}
                  </strong>
                </div>

                <span className="review-date">
                  {review.createdAt
                    ? new Date(review.createdAt).toLocaleDateString("uk-UA")
                    : ""}
                </span>
              </div>

              <p className="review-text">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}