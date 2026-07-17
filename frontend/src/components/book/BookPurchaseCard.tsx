import type { Book } from "../../types/book"
import Message from "../Message"

type BookPurchaseCardProps = {
  book: Book
  isAdminOrManager: boolean

  isFavorite: boolean

  message: string
  favoriteMessage: string

  onAddToCart: () => void
  onToggleFavorite: () => void
}

export default function BookPurchaseCard({
  book,
  isAdminOrManager,

  isFavorite,

  message,
  favoriteMessage,

  onAddToCart,
  onToggleFavorite,
}: BookPurchaseCardProps) {
  return (
    <div className="book-purchase-card">
      <div className="book-price-block">
        <div className="book-details-price">
          {book.price} грн
        </div>

        <div
          className={
            book.stockQuantity > 0
              ? "book-stock in-stock"
              : "book-stock out-of-stock"
          }
        >
          {book.stockQuantity > 0
            ? "✓ В наявності"
            : "✕ Немає в наявності"}
        </div>
      </div>

      {!isAdminOrManager && (
        <>
          <div className="book-purchase-actions">
            <button
              className="buy-button-large"
              onClick={onAddToCart}
              disabled={book.stockQuantity <= 0}
            >
              Додати в кошик
            </button>

            <button
              type="button"
              className={`book-details-favorite-btn ${
                isFavorite ? "active" : ""
              }`}
              onClick={onToggleFavorite}
              aria-label={
                isFavorite
                  ? "Прибрати з улюблених"
                  : "Додати в улюблені"
              }
            >
              {isFavorite ? "♥" : "♡"}
            </button>
          </div>

          <Message
            text={message}
            type="success"
          />

          <Message
            text={favoriteMessage}
            type="success"
          />
        </>
      )}

      <div className="book-purchase-info">
        <h4>Способи доставки</h4>

        <ul>
          <li>Нова Пошта</li>
          <li>Укрпошта</li>
        </ul>

        <h5>У відділення / поштомат / кур’єром</h5>
      </div>
    </div>
  )
}