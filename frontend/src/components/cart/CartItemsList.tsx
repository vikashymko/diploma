import { Link } from "react-router-dom"
import type { CartItem } from "../../types/cart"

type CartItemsListProps = {
  items: CartItem[]
  onChangeQuantity: (item: CartItem, nextQuantity: number) => void
  onDeleteItem: (cartItemId: number) => void
}

export default function CartItemsList({
  items,
  onChangeQuantity,
  onDeleteItem,
}: CartItemsListProps) {
  return (
    <div className="card">
      {items.map((item) => (
        <div
          key={item.id}
          className="cart-item"
        >
          <img
            src={item.book.coverImageUrl}
            alt={item.book.title}
            className="cart-item-image"
          />

          <div>
            <Link to={`/books/${item.book.id}`}>
              <h3 className="cart-item-title">
                {item.book.title}
              </h3>
            </Link>

            <p className="cart-item-author">
              {item.book.authorName || "Автор не вказаний"}
            </p>

            <p className="cart-item-stock">
              ✓ В наявності
            </p>
          </div>

          <div className="cart-item-quantity">
            <button
              type="button"
              onClick={() => {
                if (item.quantity > 1) {
                  onChangeQuantity(item, item.quantity - 1)
                }
              }}
            >
              −
            </button>

            <input
              type="number"
              value={item.quantity}
              min={1}
              max={item.book.stockQuantity}
              onChange={(e) => {
                const value = Number(e.target.value)

                if (value >= 1) {
                  onChangeQuantity(item, value)
                }
              }}
              className="cart-item-quantity-input"
            />

            <button
              type="button"
              onClick={() => {
                if (
                  item.quantity <
                  (item.book.stockQuantity ?? 9999)
                ) {
                  onChangeQuantity(
                    item,
                    item.quantity + 1
                  )
                }
              }}
            >
              +
            </button>
          </div>

          <div className="cart-item-price">
            <p className="cart-item-price-text">
              {item.book.price} грн × {item.quantity}
            </p>

            <h3 className="cart-item-total">
              {Number(item.book.price) * item.quantity} грн
            </h3>
          </div>

          <button
            type="button"
            className="cart-remove-button"
            onClick={() => onDeleteItem(item.id)}
            title="Видалити з кошика"
          >
            🗑
          </button>
        </div>
      ))}
    </div>
  )
}