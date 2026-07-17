import type { Order } from "../../../types/order"
import Modal from "../../ui/Modal"
import {
  formatOrderDateTime,
  getDeliveryServiceLabel,
  getDeliveryTypeLabel,
} from "../../../utils/orderStatus"

type ManagerOrderDetailsModalProps = {
  order: Order
  onClose: () => void
}

export default function ManagerOrderDetailsModal({
  order,
  onClose,
}: ManagerOrderDetailsModalProps) {
  return (
    <Modal
      title={`Замовлення № ${order.id}`}
      onClose={onClose}
      width="min(900px, 95vw)"
    >
      <p className="order-modal-date">
        від {formatOrderDateTime(order.createdAt)}
      </p>

      <div className="order-modal-user">
        Користувач: <b>{order.customerEmail || "—"}</b>
      </div>

      <div className="order-modal-delivery">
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
          <strong>Адреса:</strong> {order.deliveryAddress || "—"}
        </p>
      </div>

      <h3>Товари</h3>

      <div className="order-modal-items">
        {order.items.map((item) => (
          <div key={item.id} className="order-product-row">
            {item.coverImageUrl ? (
              <img
                src={item.coverImageUrl}
                alt={item.bookTitle}
                className="order-product-cover"
              />
            ) : (
              <div className="order-product-cover-placeholder">
                Нема фото
              </div>
            )}

            <div>
              <h4>{item.bookTitle}</h4>

              <p className="order-product-author">
                {item.authorName || "Автор не вказаний"}
              </p>
              
              <p>
                {item.quantity} шт. × {item.priceAtPurchase} грн
              </p>
            </div>

            <b>{item.quantity * Number(item.priceAtPurchase)} грн</b>
          </div>
        ))}
      </div>

      <div className="order-modal-total">
        Разом: <b>{order.totalPrice} грн</b>
      </div>
    </Modal>
  )
}