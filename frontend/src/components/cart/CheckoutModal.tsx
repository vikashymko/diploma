import {
  formatCardNumber,
  formatCardExpiry,
  formatCvv,
  isValidCardExpiry,
} from "../../utils/paymentFormatters"
import Modal from "../ui/Modal"

type CheckoutData = {
  deliveryService: string
  deliveryType: string
  deliveryAddress: string
}

type PaymentData = {
  cardNumber: string
  cardExpiry: string
  cardCvv: string
}

type CheckoutModalProps = {
  checkoutData: CheckoutData
  setCheckoutData: React.Dispatch<React.SetStateAction<CheckoutData>>

  paymentData: PaymentData
  setPaymentData: React.Dispatch<React.SetStateAction<PaymentData>>

  showMessage: (text: string, type?: "error" | "success") => void

  setIsCheckoutModalOpen: React.Dispatch<React.SetStateAction<boolean>>
  handleCheckout: () => Promise<void>
}

export default function CheckoutModal({
  checkoutData,
  setCheckoutData,
  paymentData,
  setPaymentData,
  showMessage,
  setIsCheckoutModalOpen,
  handleCheckout,
}: CheckoutModalProps) {
  const closeModal = () => {
    setIsCheckoutModalOpen(false)
  }

  const confirmCheckout = async () => {
    if (!checkoutData.deliveryAddress.trim()) {
      showMessage("Вкажіть адресу або відділення доставки", "error")
      return
    }

    const cardNumberDigits = paymentData.cardNumber.replace(/\D/g, "")

    if (cardNumberDigits.length !== 16) {
      showMessage("Номер карти має містити 16 цифр", "error")
      return
    }

    if (!isValidCardExpiry(paymentData.cardExpiry)) {
      showMessage("Вкажіть термін дії карти у форматі MM/YY", "error")
      return
    }

    if (paymentData.cardCvv.length !== 3) {
      showMessage("CVV має містити 3 цифри", "error")
      return
    }

    closeModal()
    await handleCheckout()
  }

  return (
    <Modal
      title="Оформлення замовлення"
      onClose={closeModal}
      width="460px"
    >
      <div className="checkout-modal-fields">
        <label>
          <span>Служба доставки</span>

          <select
            value={checkoutData.deliveryService}
            onChange={(e) =>
              setCheckoutData((prev) => ({
                ...prev,
                deliveryService: e.target.value,
              }))
            }
            className="checkout-modal-field"
          >
            <option value="NOVA_POSHTA">Нова Пошта</option>
            <option value="UKR_POSHTA">Укрпошта</option>
          </select>
        </label>

        <label>
          <span>Тип доставки</span>

          <select
            value={checkoutData.deliveryType}
            onChange={(e) =>
              setCheckoutData((prev) => ({
                ...prev,
                deliveryType: e.target.value,
              }))
            }
            className="checkout-modal-field"
          >
            <option value="BRANCH">Відділення</option>
            <option value="POSTOMAT">Поштомат</option>
            <option value="COURIER">Курʼєр</option>
          </select>
        </label>

        <label>
          <span>Адреса / відділення</span>

          <input
            type="text"
            value={checkoutData.deliveryAddress}
            onChange={(e) =>
              setCheckoutData((prev) => ({
                ...prev,
                deliveryAddress: e.target.value,
              }))
            }
            placeholder="Наприклад: м. Київ, відділення №12"
            className="checkout-modal-field"
          />
        </label>

        <label>
          <span>Номер карти</span>

          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            name="fake-card-number"
            value={paymentData.cardNumber}
            onChange={(e) =>
              setPaymentData((prev) => ({
                ...prev,
                cardNumber: formatCardNumber(e.target.value),
              }))
            }
            placeholder="0000 0000 0000 0000"
            maxLength={19}
            className="checkout-modal-field"
          />
        </label>

        <div className="checkout-modal-card-row">
          <label>
            <span>Термін дії</span>

            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              name="fake-expiry"
              value={paymentData.cardExpiry}
              onChange={(e) =>
                setPaymentData((prev) => ({
                  ...prev,
                  cardExpiry: formatCardExpiry(e.target.value),
                }))
              }
              placeholder="MM/YY"
              maxLength={5}
              className="checkout-modal-field"
            />
          </label>

          <label>
            <span>CVV</span>

            <input
              type="text"
              inputMode="numeric"
              autoComplete="off"
              name="secure-code"
              data-form-type="other"
              value={paymentData.cardCvv}
              onChange={(e) =>
                setPaymentData((prev) => ({
                  ...prev,
                  cardCvv: formatCvv(e.target.value),
                }))
              }
              placeholder="CVV"
              maxLength={3}
              className="checkout-modal-field"
            />
          </label>
        </div>
      </div>

      <div className="checkout-modal-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={closeModal}
        >
          Скасувати
        </button>

        <button
          type="button"
          onClick={confirmCheckout}
        >
          Підтвердити замовлення
        </button>
      </div>
    </Modal>
  )
}