import { useEffect, useMemo, useState } from "react"
import { getAllOrders, updateOrderStatus } from "../api/manager"
import type { Order } from "../types/order"
import { orderStatusOrder } from "../utils/orderStatus"
import ManagerOrdersFilters from "../components/manager/orders/ManagerOrdersFilters"
import ManagerOrdersTable from "../components/manager/orders/ManagerOrdersTable"
import ManagerOrderDetailsModal from "../components/manager/orders/ManagerOrderDetailsModal"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

export default function ManagerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([])

  const { message, messageType, showMessage } = useMessage()

  const loadOrders = () => {
    getAllOrders()
      .then(setOrders)
      .catch(() =>
        showMessage(
          "Не вдалося завантажити замовлення",
          "error"
        )
      )
  }

  useEffect(() => {
    loadOrders()
  }, [])

  const handleStatusChange = async (
    orderId: number,
    status: string
  ) => {
    try {
      await updateOrderStatus(orderId, status)

      loadOrders()

      showMessage(
        "Статус замовлення оновлено",
        "success"
      )
    } catch {
      showMessage(
        "Не вдалося змінити статус",
        "error"
      )
    }
  }

  const filteredAndSortedOrders = useMemo(() => {
    return [...orders]
      .filter((order) =>
        selectedStatuses.length === 0
          ? true
          : selectedStatuses.includes(order.status)
      )
      .sort((a, b) => {
        const statusCompare =
          orderStatusOrder[a.status] -
          orderStatusOrder[b.status]

        if (statusCompare !== 0) {
          return statusCompare
        }

        return (
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
        )
      })
  }, [orders, selectedStatuses])

  const toggleStatusFilter = (status: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((item) => item !== status)
        : [...prev, status]
    )
  }

  return (
    <div className="manager-orders-page">
      <h1>Замовлення</h1>

      <Message
        text={message}
        type={messageType}
      />

      <ManagerOrdersFilters
        selectedStatuses={selectedStatuses}
        onToggleStatus={toggleStatusFilter}
        onClear={() => setSelectedStatuses([])}
      />

      <ManagerOrdersTable
        orders={filteredAndSortedOrders}
        onStatusChange={handleStatusChange}
        onOpenDetails={setSelectedOrder}
      />

      {selectedOrder && (
        <ManagerOrderDetailsModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  )
}