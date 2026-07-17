import type { Order } from "../../../types/order"
import {
  formatOrderDateTime,
  orderStatuses,
  orderStatusLabels,
} from "../../../utils/orderStatus"

type ManagerOrdersTableProps = {
  orders: Order[]
  onStatusChange: (orderId: number, status: string) => void
  onOpenDetails: (order: Order) => void
}

export default function ManagerOrdersTable({
  orders,
  onStatusChange,
  onOpenDetails,
}: ManagerOrdersTableProps) {
  return (
    <div className="manager-orders-table-card">
      <table className="manager-orders-table">
        <thead>
          <tr>
            <th>Номер замовлення</th>
            <th>Користувач</th>
            <th>Дата</th>
            <th>Сума</th>
            <th>Статус</th>
            <th>Деталі</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order.id}>
              <td>№ {order.id}</td>

              <td>{order.customerEmail || "—"}</td>

              <td>{formatOrderDateTime(order.createdAt)}</td>

              <td>
                <b>{order.totalPrice} грн</b>
              </td>

              <td>
                <select
                  value={order.status}
                  onChange={(e) => onStatusChange(order.id, e.target.value)}
                  className={`order-status-select status-${order.status.toLowerCase()}`}
                >
                  {orderStatuses.map((status) => (
                    <option key={status} value={status}>
                      {orderStatusLabels[status]}
                    </option>
                  ))}
                </select>
              </td>

              <td>
                <button
                  type="button"
                  className="order-details-button"
                  onClick={() => onOpenDetails(order)}
                >
                  Деталі
                </button>
              </td>
            </tr>
          ))}

          {orders.length === 0 && (
            <tr>
              <td colSpan={6} className="empty-orders">
                Замовлень немає
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}