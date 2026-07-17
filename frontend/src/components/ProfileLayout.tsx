import { Link, useLocation } from "react-router-dom"
import AppIcon from "./AppIcon"
import profileIcon from "../icons/profile.png"
import heartIcon from "../icons/heart.png"
import cartIcon from "../icons/cart.png"
import exitIcon from "../icons/exit.png"
//import authourIcon from "../icons/authour.png"
//import allBooksIcon from "../icons/all-books.png"
//import categoryIcon from "../icons/category.png"
import addIcon from "../icons/add.png"
import orderIcon from "../icons/order.png"
import ordersIcon from "../icons/orders.png"
import usersIcon from "../icons/user.png"
//import starIcon from "../icons/star.png"
//import managersIcon from "../icons/manager.png"
import booksIcon from "../icons/all_books.png"


type ProfileLayoutProps = {
  children: React.ReactNode
}

export default function ProfileLayout({ children }: ProfileLayoutProps) {
  const location = useLocation()

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const isAdmin = user?.roles?.includes("ADMIN")
  const isManager = user?.roles?.includes("MANAGER")
  const isStaff = isAdmin || isManager

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/books"
  }

  const getLinkClassName = (path: string) =>
    location.pathname === path
      ? "profile-sidebar-link sidebar-link active"
      : "profile-sidebar-link sidebar-link"

  return (
    <div className="page">
      <div className="profile-layout">
        <aside className="profile-sidebar">
          {!isStaff && (
            <>
              <Link
                to="/customer/profile"
                className={getLinkClassName("/customer/profile")}
              >
                <AppIcon src={profileIcon} alt="Профіль" /> Профіль
              </Link>

              <Link
                to="/favorites"
                className={getLinkClassName("/favorites")}
              >
                <AppIcon src={heartIcon} alt="Улюблені" /> Улюблені
              </Link>

              <Link
                to="/cart"
                className={getLinkClassName("/cart")}
              >
                <AppIcon src={cartIcon} alt="Кошик" /> Кошик
              </Link>

              <Link
                to="/orders"
                className={getLinkClassName("/orders")}
              >
                <AppIcon src={orderIcon} alt="Мої замовлення" /> Мої замовлення
              </Link>
            </>
          )}

          {isAdmin && (
            <>
              <Link
                to="/admin/users"
                className={getLinkClassName("/admin/users")}
              >
                <AppIcon src={usersIcon} alt="Користувачі" /> Користувачі
              </Link>

              <Link
                to="/admin/books"
                className={getLinkClassName("/admin/books")}
              >
                <AppIcon src={booksIcon} alt="Книги" /> Книги
              </Link>

              <Link
                to="/admin/books/new"
                className={getLinkClassName("/admin/books/new")}
              >
                <AppIcon src={addIcon} alt="Додати книгу" /> Додати книгу
              </Link>
            </>
          )}

          {isManager && (
            <Link
              to="/manager/orders"
              className={getLinkClassName("/manager/orders")}
            >
              <AppIcon src={ordersIcon} alt="Замовлення" /> Замовлення
            </Link>
          )}

          <button
            type="button"
            onClick={logout}
            className="profile-sidebar-logout sidebar-logout"
          >
            <AppIcon src={exitIcon} alt="Вихід" /> Вихід
          </button>
        </aside>

        <main className="profile-layout-content">
          {children}
        </main>
      </div>
    </div>
  )
}