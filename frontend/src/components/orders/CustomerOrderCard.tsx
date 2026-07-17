import type { CustomerOrder } from "../../types/orderCustomer"
import {
  formatOrderDate,
  getOrderTotal,
  getStatusClass,
  getStatusLabel,
} from "../../utils/orderHelpers"

import {
  getDeliveryServiceLabel,
  getDeliveryTypeLabel,
} from "../../utils/orderStatus"

type CustomerOrderCardProps = {
  order: CustomerOrder
  isOpened: boolean
  onToggle: () => void
}

export default function CustomerOrderCard({
  order,
  isOpened,
  onToggle,
}: CustomerOrderCardProps) {
  const orderDate = order.createdAt || order.orderDate
  const orderTotal = getOrderTotal(order)

  return (
    <div
      className="card customer-order-card"
    >
      <button
        type="button"
        onClick={onToggle}
        className="customer-order-toggle"
      >
        <div className="customer-order-header">
          <div>
            <h2 className="customer-order-title">
              № {order.id}
            </h2>

            <div className="customer-order-meta">
              <div className="customer-order-meta-column">
                <div className="customer-order-meta-row">
                  <p className="customer-order-date">
                    від {formatOrderDate(orderDate)}
                  </p>

                  <span className={getStatusClass(order.status)}>
                    {getStatusLabel(order.status)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <span
            className={`customer-order-arrow ${isOpened ? "opened" : ""}`}
          >
            ⌄
          </span>
        </div>
      </button>

      {isOpened && (
        <div className="customer-order-content">
          <div className="customer-order-delivery">
            <h3>Доставка</h3>

            <p>
              <strong>Служба доставки:</strong>{" "}
              {getDeliveryServiceLabel(order.deliveryService)}
            </p>

            <p>
              <strong>Тип доставки:</strong>{" "}
              {getDeliveryTypeLabel(order.deliveryType)}
            </p>

            <p>
              <strong>Адреса:</strong> {order.deliveryAddress}
            </p>
          </div>

          <h3 className="customer-order-products-title">
            Товари
          </h3>

          <div className="customer-order-products">
            {(order.items || []).map((item) => {
              const bookTitle =
                item.book?.title ||
                item.bookTitle ||
                "Назва не вказана"

              const authorName =
                item.book?.authorName ||
                item.book?.author?.name ||
                item.authorName ||
                "Автор не вказаний"

              const itemPrice = Number(
                item.price ||
                item.priceAtPurchase ||
                item.book?.price ||
                0
              )

              const coverImage =
                item.book?.coverImageUrl ||
                item.coverImageUrl

              return (
                <div
                  key={item.id}
                  className="customer-order-product"
                >
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt={bookTitle}
                      className="customer-order-product-image"
                    />
                  ) : (
                    <div className="customer-order-product-placeholder">
                      Нема фото
                    </div>
                  )}

                  <div>
                    <h3 className="customer-order-product-title">
                      {bookTitle}
                    </h3>

                    <p className="customer-order-product-author">
                      {authorName}
                    </p>

                    <p className="customer-order-product-quantity">
                      {item.quantity} шт. × {itemPrice} грн
                    </p>
                  </div>

                  <b className="customer-order-product-total">
                    {item.quantity * itemPrice} грн
                  </b>
                </div>
              )
            })}
          </div>

          <div className="customer-order-footer">
            <p className="customer-order-cancel-note">
              Щоб скасувати замовлення, зателефонуйте на +380997801884
            </p>

            <h2 className="customer-order-total">
              Разом: {orderTotal} грн
            </h2>
          </div>
        </div>
      )}
    </div>
  )
}