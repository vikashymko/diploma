import { useEffect, useMemo, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { getBooks } from "../api/books"
import type { Book } from "../types/book"

import AppIcon from "./AppIcon"
import profileIcon from "../icons/profile.png"
import heartIcon from "../icons/heart.png"
import cartIcon from "../icons/cart.png"
import exitIcon from "../icons/exit.png"
import orderIcon from "../icons/order.png"
import ordersIcon from "../icons/orders.png"
import managersIcon from "../icons/manager.png"

export default function Navbar() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const [search, setSearch] = useState(searchParams.get("search") || "")
  const [books, setBooks] = useState<Book[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)

  useEffect(() => {
    getBooks({})
      .then(setBooks)
      .catch(() => setBooks([]))
  }, [])

  const normalize = (value: string) => value.toLowerCase().trim()

  const suggestions = useMemo(() => {
    const query = normalize(search)

    if (query.length < 2) return []

    return books
      .filter((book) => {
        const title = normalize(book.title || "")
        const author = normalize(book.author?.name || "")
        const category = normalize(
          book.categories?.map((category) => category.name).join(" ") || ""
        )
        const isbn = normalize(book.isbn || "")

        return (
          title.includes(query) ||
          author.includes(query) ||
          category.includes(query) ||
          isbn.includes(query)
        )
      })
      .slice(0, 6)
  }, [search, books])

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    window.location.href = "/books"
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    const trimmedSearch = search.trim()
    setShowSuggestions(false)

    if (trimmedSearch) {
      navigate(`/books?search=${encodeURIComponent(trimmedSearch)}`)
    } else {
      navigate("/books")
    }
  }

  const handleSelectBook = (bookId: number) => {
    setShowSuggestions(false)
    setSearch("")
    navigate(`/books/${bookId}`)
  }

  const isAdmin = user?.roles?.includes("ADMIN")
  const isManager = user?.roles?.includes("MANAGER")

  const profileLink =
    isAdmin || isManager ? "/admin/profile" : "/customer/profile"

  return (
    <nav className="navbar">
      <Link to="/books" className="navbar-logo">
        BookStore
      </Link>

      <form onSubmit={handleSearch} className="navbar-search-form">
        <input
          type="text"
          placeholder="Пошук"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => setShowSuggestions(true)}
          className="navbar-search-input"
        />

        <button type="submit">Знайти</button>

        {showSuggestions && suggestions.length > 0 && (
          <div className="navbar-suggestions">
            {suggestions.map((book) => (
              <button
                key={book.id}
                type="button"
                onMouseDown={() => handleSelectBook(book.id)}
                className="navbar-suggestion-button"
              >
                <img
                  src={book.coverImageUrl}
                  alt={book.title}
                  className="navbar-suggestion-image"
                />

                <div>
                  <b>{book.title}</b>

                  <p className="navbar-suggestion-author">
                    {book.author?.name || "Автор не вказаний"}
                  </p>

                  <small>{book.price} грн</small>
                </div>
              </button>
            ))}
          </div>
        )}
      </form>

      <div className="navbar-actions">
        {user ? (
          <>
            {!isAdmin && !isManager && (
              <>
                <Link
                  to="/favorites"
                  className="navbar-icon-link"
                  title="Улюблені"
                >
                  <AppIcon src={heartIcon} alt="Улюблені" />
                </Link>

                <Link to="/cart" className="navbar-icon-link" title="Кошик">
                  <AppIcon src={cartIcon} alt="Кошик" />
                </Link>
              </>
            )}

            <div
              className="navbar-profile-wrapper"
              onMouseEnter={() => setProfileMenuOpen(true)}
              onMouseLeave={() => setProfileMenuOpen(false)}
            >
              <button
                type="button"
                className="navbar-icon-button"
                title="Профіль"
              >
                <AppIcon src={profileIcon} alt="Профіль" />
              </button>

              {profileMenuOpen && (
                <div className="navbar-profile-menu">
                  <p className="navbar-profile-greeting">
                    Вітаємо, {user.firstName || "користувачу"}
                  </p>

                  <Link className="navbar-menu-item" to={profileLink}>
                    <AppIcon src={profileIcon} alt="Профіль" /> Профіль
                  </Link>

                  {isAdmin && (
                    <Link className="navbar-menu-item" to="/admin/users">
                      <AppIcon src={managersIcon} alt="Управління менеджерами" /> Управління менеджерами
                    </Link>
                  )}

                  {!isAdmin && !isManager && (
                    <>
                      <Link className="navbar-menu-item" to="/favorites">
                        <AppIcon src={heartIcon} alt="Улюблені" /> Улюблені
                      </Link>

                      <Link className="navbar-menu-item" to="/cart">
                        <AppIcon src={cartIcon} alt="Кошик" /> Кошик
                      </Link>

                      <Link className="navbar-menu-item" to="/orders">
                        <AppIcon src={orderIcon} alt="Мої замовлення" /> Мої замовлення
                      </Link>
                    </>
                  )}

                  {isManager && (
                    <Link className="navbar-menu-item" to="/manager/orders">
                      <AppIcon src={ordersIcon} alt="Замовлення" /> Замовлення
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={logout}
                    className="navbar-menu-item"
                  >
                    <AppIcon src={exitIcon} alt="Вийти" /> Вихід
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={logout}
              className="navbar-icon-button"
              title="Вийти"
            >
              <AppIcon src={exitIcon} alt="Вийти" />
            </button>
          </>
        ) : (
          <Link to="/login" className="navbar-icon-link" title="Увійти">
            <AppIcon src={profileIcon} alt="Профіль" />
          </Link>
        )}
      </div>
    </nav>
  )
}