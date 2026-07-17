import type React from "react"
import { Link, useLocation } from "react-router-dom"

import AppIcon from "./AppIcon"
import profileIcon from "../icons/profile.png"
import heartIcon from "../icons/heart.png"
import cartIcon from "../icons/cart.png"
import exitIcon from "../icons/exit.png"
import authourIcon from "../icons/author.png"
import allBooksIcon from "../icons/all_books.png"
import categoryIcon from "../icons/category.png"
import catalogIcon from "../icons/catalog.png"
import addIcon from "../icons/add.png"
import orderIcon from "../icons/order.png"
import newOrdersIcon from "../icons/new_orders.png"
import usersIcon from "../icons/user.png"
import starIcon from "../icons/star.png"
import managersIcon from "../icons/managers.png"
import booksIcon from "../icons/all_books.png"

type AdminLayoutProps = {
  children: React.ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation()

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const isAdmin = user?.roles?.includes("ADMIN")

  const managerPermissions: string[] =
    user?.permissions || user?.managerPermissions || []

  const hasAnyPermission = (permissions: string[]) =>
    isAdmin ||
    permissions.some((permission) => managerPermissions.includes(permission))

  const isActive = (paths: string[]) =>
    paths.some((path) => location.pathname === path)

  const getLinkClassName = (paths: string[]) =>
    isActive(paths)
      ? "admin-sidebar-link sidebar-link active"
      : "admin-sidebar-link sidebar-link"

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")

    window.location.href = "/books"
  }

  return (
    <div className="page">
      <div className="admin-layout">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-header">
            <h2 className="admin-sidebar-title">
              {isAdmin ? "Панель адміністратора" : "Панель менеджера"}
            </h2>
          </div>

          <Link to="/books" className={getLinkClassName(["/books"])}>
            <AppIcon src={catalogIcon} alt="Каталог" /> Каталог
          </Link>

          <Link
            to="/admin/profile"
            className={getLinkClassName(["/admin/profile"])}
          >
            <AppIcon src={profileIcon} alt="Профіль" /> Профіль
          </Link>

          {isAdmin && (
            <Link
              to="/admin/users"
              className={getLinkClassName(["/admin/users"])}
            >
              <AppIcon src={managersIcon} alt="Користувачі" /> Управління менеджерами
            </Link>
          )}

          {hasAnyPermission(["BOOK_CREATE", "BOOK_UPDATE", "BOOK_DELETE"]) && (
            <Link
              to="/admin/books"
              className={getLinkClassName(["/admin/books"])}
            >
              <AppIcon src={booksIcon} alt="Книги" /> Усі книги
            </Link>
          )}

          {isAdmin && (
            <Link
              to="/admin/books/new"
              className={getLinkClassName(["/admin/books/new"])}
            >
              <AppIcon src={addIcon} alt="Додати книгу" /> Додати книгу
            </Link>
          )}

          {hasAnyPermission([
            "AUTHOR_CREATE",
            "AUTHOR_UPDATE",
            "AUTHOR_DELETE",
          ]) && (
            <Link
              to="/admin/authors"
              className={getLinkClassName(["/admin/authors"])}
            >
              <AppIcon src={authourIcon} alt="Автори" /> Автори
            </Link>
          )}

          {hasAnyPermission([
            "CATEGORY_CREATE",
            "CATEGORY_UPDATE",
            "CATEGORY_DELETE",
          ]) && (
            <Link
              to="/admin/categories"
              className={getLinkClassName(["/admin/categories"])}
            >
              <AppIcon src={categoryIcon} alt="Категорії" /> Категорії
            </Link>
          )}

          <Link
            to="/manager/orders"
            className={getLinkClassName(["/manager/orders"])}
          >
            <AppIcon src={newOrdersIcon} alt="Замовлення" /> Замовлення
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="admin-sidebar-logout sidebar-logout"
          >
            <AppIcon src={exitIcon} alt="Вихід" /> Вийти
          </button>
        </aside>

        <main className="admin-layout-content">
          {children}
        </main>
      </div>
    </div>
  )
}