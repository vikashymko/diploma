type CartSummaryProps = {
  totalItems: number
  totalPrice: number
  onCheckout: () => void
}

export default function CartSummary({
  totalItems,
  totalPrice,
  onCheckout,
}: CartSummaryProps) {
  return (
    <aside className="card">
      <h2>Разом</h2>

      <div className="cart-summary-row">
        <span>Товарів:</span>
        <b>{totalItems}</b>
      </div>

      <div className="cart-summary-total">
        <span>Сума:</span>
        <b>{totalPrice} грн</b>
      </div>

      <button
        type="button"
        onClick={onCheckout}
        className="cart-summary-button"
      >
        Оформити замовлення
      </button>
    </aside>
  )
}