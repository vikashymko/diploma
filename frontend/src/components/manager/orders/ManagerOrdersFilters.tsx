import { orderStatuses, orderStatusLabels } from "../../../utils/orderStatus"

type ManagerOrdersFiltersProps = {
  selectedStatuses: string[]
  onToggleStatus: (status: string) => void
  onClear: () => void
}

export default function ManagerOrdersFilters({
  selectedStatuses,
  onToggleStatus,
  onClear,
}: ManagerOrdersFiltersProps) {
  return (
    <div className="manager-orders-filters">
      <span>Фільтр за статусом:</span>

      {orderStatuses.map((status) => (
        <button
          key={status}
          type="button"
          className={
            selectedStatuses.includes(status)
              ? `status-filter active status-${status.toLowerCase()}`
              : "status-filter"
          }
          onClick={() => onToggleStatus(status)}
        >
          {orderStatusLabels[status]}
        </button>
      ))}

      {selectedStatuses.length > 0 && (
        <button type="button" className="status-filter clear" onClick={onClear}>
          Очистити
        </button>
      )}
    </div>
  )
}
