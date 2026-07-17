import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  getCart,
  removeCartItem,
  updateCartItemQuantity,
  checkout,
} from "../api/cart"
import ProfileLayout from "../components/ProfileLayout"
import type { CartItem } from "../types/cart"
import CheckoutModal from "../components/cart/CheckoutModal"
import CartItemsList from "../components/cart/CartItemsList"
import CartSummary from "../components/cart/CartSummary"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

export default function CartPage() {
  const navigate = useNavigate()

  const [items, setItems] = useState<CartItem[]>([])

  const [isCheckoutModalOpen, setIsCheckoutModalOpen] =
    useState(false)

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  })

  const [checkoutData, setCheckoutData] = useState({
    deliveryService: "NOVA_POSHTA",
    deliveryType: "BRANCH",
    deliveryAddress: "",
  })

  const {
    message,
    messageType,
    showMessage,
  } = useMessage()

  const loadCart = async () => {
    try {
      const data = await getCart()

      setItems(data.items || data || [])
    } catch {
      showMessage(
        "Не вдалося завантажити кошик",
        "error"
      )
    }
  }

  useEffect(() => {
    loadCart()
  }, [])

  const totalPrice = useMemo(() => {
    return items.reduce((sum, item) => {
      return sum + Number(item.book.price) * item.quantity
    }, 0)
  }, [items])

  const totalItems = useMemo(() => {
    return items.reduce(
      (sum, item) => sum + item.quantity,
      0
    )
  }, [items])

  const changeQuantity = async (
    item: CartItem,
    nextQuantity: number
  ) => {
    if (nextQuantity < 1) return

    const stockQuantity =
      item.book.stockQuantity ?? 9999

    if (nextQuantity > stockQuantity) {
      showMessage(
        `На складі доступно лише ${stockQuantity} шт.`,
        "error"
      )

      return
    }

    try {
      await updateCartItemQuantity(
        item.id,
        nextQuantity
      )

      setItems((prevItems) =>
        prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? {
                ...cartItem,
                quantity: nextQuantity,
              }
            : cartItem
        )
      )
    } catch {
      showMessage(
        "Не вдалося змінити кількість товару",
        "error"
      )
    }
  }

  const deleteItem = async (
    cartItemId: number
  ) => {
    try {
      await removeCartItem(cartItemId)

      setItems((prevItems) =>
        prevItems.filter(
          (item) => item.id !== cartItemId
        )
      )

      showMessage(
        "Товар видалено з кошика",
        "success"
      )
    } catch {
      showMessage(
        "Не вдалося видалити товар із кошика",
        "error"
      )
    }
  }

  const handleCheckout = async () => {
    try {
      await checkout({
        deliveryService:
          checkoutData.deliveryService,

        deliveryType:
          checkoutData.deliveryType,

        deliveryAddress:
          checkoutData.deliveryAddress,
      })

      navigate("/orders")
    } catch (err) {
      console.error(err)

      showMessage(
        "Не вдалося оформити замовлення",
        "error"
      )
    }
  }

  return (
    <ProfileLayout>
      <h1>Кошик товарів</h1>

      <Message
        text={message}
        type={messageType}
      />

      {items.length === 0 ? (
        <div className="card">
          <p>Кошик порожній</p>

          <Link to="/books">
            Перейти до каталогу
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <CartItemsList
            items={items}
            onChangeQuantity={changeQuantity}
            onDeleteItem={deleteItem}
          />

          <CartSummary
            totalItems={totalItems}
            totalPrice={totalPrice}
            onCheckout={() =>
              setIsCheckoutModalOpen(true)
            }
          />
        </div>
      )}

      {isCheckoutModalOpen && (
        <CheckoutModal
          checkoutData={checkoutData}
          setCheckoutData={setCheckoutData}
          paymentData={paymentData}
          setPaymentData={setPaymentData}
          showMessage={showMessage}
          setIsCheckoutModalOpen={
            setIsCheckoutModalOpen
          }
          handleCheckout={handleCheckout}
        />
      )}
    </ProfileLayout>
  )
}