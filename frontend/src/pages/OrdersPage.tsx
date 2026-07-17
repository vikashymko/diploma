import { useEffect, useMemo, useState } from "react"
import { getMyOrders } from "../api/orders"
import ProfileLayout from "../components/ProfileLayout"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"
import type { CustomerOrder } from "../types/orderCustomer"
import { getStatusLabel, statusPriority } from "../utils/orderHelpers"
import CustomerOrderCard from "../components/orders/CustomerOrderCard"

export default function OrdersPage() {
  const [orders, setOrders] = useState<CustomerOrder[]>([])
  const [openedOrderIds, setOpenedOrderIds] = useState<number[]>([])
  const [statusFilter, setStatusFilter] = useState("")

  const { message, messageType, showMessage } = useMessage()

  useEffect(() => {
    getMyOrders()
      .then((data) => {
        setOrders(data || [])
      })
      .catch(() => {
        showMessage("Не вдалося завантажити замовлення", "error")
      })
  }, [])

  const filteredOrders = useMemo(() => {
    return [...orders]
      .filter((order) => {
        if (!statusFilter) return true
        return order.status === statusFilter
      })
      .sort((a, b) => {
        const priorityA = statusPriority[a.status] || 999
        const priorityB = statusPriority[b.status] || 999

        if (priorityA !== priorityB) {
          return priorityA - priorityB
        }

        const dateA = new Date(a.createdAt || a.orderDate || "").getTime()
        const dateB = new Date(b.createdAt || b.orderDate || "").getTime()

        return dateB - dateA
      })
  }, [orders, statusFilter])

  const statuses = useMemo(() => {
    return Array.from(
      new Set(orders.map((order) => order.status).filter(Boolean))
    )
  }, [orders])

  const toggleOrder = (orderId: number) => {
    setOpenedOrderIds((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    )
  }

  return (
    <ProfileLayout>
      <h1>Мої замовлення</h1>

      <Message text={message} type={messageType} />

      <div className="card customer-orders-filter-card">
        <label className="customer-orders-filter-label">
          Статус:
        </label>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="customer-orders-filter-select"
        >
          <option value="">Усі замовлення</option>

          {statuses.map((status) => (
            <option key={status} value={status}>
              {getStatusLabel(status)}
            </option>
          ))}
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="card">
          <p>Замовлень поки немає</p>
        </div>
      ) : (
        <div className="customer-orders-list">
          {filteredOrders.map((order) => (
            <CustomerOrderCard
              key={order.id}
              order={order}
              isOpened={openedOrderIds.includes(order.id)}
              onToggle={() => toggleOrder(order.id)}
            />
          ))}
        </div>
      )}
    </ProfileLayout>
  )
}