import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { getBookRating, getBooks, getPopularBooks, getMlRecommendedBooks } from "../api/books"
import { getCategories } from "../api/categories"
import type { Book, Category, SimilarBook } from "../types/book"
import BookCard from "../components/BookCard"
import CatalogFilters from "../components/catalog/CatalogFilters"
import CatalogSidebar from "../components/catalog/CatalogSidebar"
import Message from "../components/Message"
import useCatalogFilters from "../hooks/useCatalogFilters"
import useMessage from "../hooks/useMessage"

type BookWithRating = Book & {
  rating?: number
}

type CatalogPageProps = {
  insideAdminLayout?: boolean
}

export default function CatalogPage({
  insideAdminLayout = false,
}: CatalogPageProps) {
  const [searchParams] = useSearchParams()
  const search = searchParams.get("search") || ""

  const userData = localStorage.getItem("user")
  const user = userData ? JSON.parse(userData) : null

  const isAdminOrManager =
    user?.roles?.includes("ADMIN") ||
    user?.roles?.includes("MANAGER")

  const [books, setBooks] = useState<BookWithRating[]>([])
  const [recommended, setRecommended] = useState<SimilarBook[]>([])
  const [popular, setPopular] = useState<SimilarBook[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  const { message, messageType, showMessage } = useMessage()

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(console.error)

    getPopularBooks()
      .then(setPopular)
      .catch(() => setPopular([]))

    const loadRecommendations = () => {
      if (!user || isAdminOrManager) {
        setRecommended([])
        return
      }

      getMlRecommendedBooks()
        .then(setRecommended)
        .catch(() => setRecommended([]))
    }

    loadRecommendations()

    window.addEventListener("favorites-updated", loadRecommendations)
    window.addEventListener("cart-updated", loadRecommendations)

    return () => {
      window.removeEventListener("favorites-updated", loadRecommendations)
      window.removeEventListener("cart-updated", loadRecommendations)
    }
  }, [])

  useEffect(() => {
    getBooks({ search })
      .then(async (data) => {
        const booksWithRatings = await Promise.all(
          data.map(async (book) => {
            try {
              const rating = await getBookRating(String(book.id))

              return {
                ...book,
                rating,
              }
            } catch {
              return {
                ...book,
                rating: 0,
              }
            }
          })
        )

        setBooks(booksWithRatings)
      })
      .catch((err) => {
        console.error(err)

        showMessage("Не вдалося завантажити книги", "error")
      })
  }, [search])

  const {
    minPrice,
    setMinPrice,
    maxPrice,
    setMaxPrice,
    minYear,
    setMinYear,
    maxYear,
    setMaxYear,
    selectedCategoryIds,
    setSelectedCategoryIds,
    selectedCoverTypes,
    setSelectedCoverTypes,
    selectedLanguages,
    setSelectedLanguages,
    selectedRatings,
    setSelectedRatings,
    openedSections,
    toggleSection,
    languages,
    coverTypes,
    priceNegativeError,
    yearNegativeError,
    priceHasError,
    yearHasError,
    clearFilters,
    filteredBooks,
  } = useCatalogFilters({ books })

  const filters = (
    <CatalogFilters
      categories={categories}
      coverTypes={coverTypes}
      languages={languages}
      openedSections={openedSections}
      toggleSection={toggleSection}
      minPrice={minPrice}
      setMinPrice={setMinPrice}
      maxPrice={maxPrice}
      setMaxPrice={setMaxPrice}
      minYear={minYear}
      setMinYear={setMinYear}
      maxYear={maxYear}
      setMaxYear={setMaxYear}
      selectedCategoryIds={selectedCategoryIds}
      setSelectedCategoryIds={setSelectedCategoryIds}
      selectedCoverTypes={selectedCoverTypes}
      setSelectedCoverTypes={setSelectedCoverTypes}
      selectedLanguages={selectedLanguages}
      setSelectedLanguages={setSelectedLanguages}
      selectedRatings={selectedRatings}
      setSelectedRatings={setSelectedRatings}
      priceHasError={priceHasError}
      yearHasError={yearHasError}
      priceNegativeError={priceNegativeError}
      yearNegativeError={yearNegativeError}
      clearFilters={clearFilters}
    />
  )

  const content = (
    <div className={isAdminOrManager ? "" : "customer-catalog-page"}>
      <div className={isAdminOrManager ? "" : "customer-catalog-header"}>
        {isAdminOrManager && (
          <div>
            <h1>Каталог</h1>
          </div>
        )}

        {search && (
          <p>
            Результати пошуку за запитом: <b>{search}</b>
          </p>
        )}
      </div>

      <div
        className={
          isAdminOrManager
            ? "catalog-admin-layout"
            : "customer-catalog-layout"
        }
      >
        {!isAdminOrManager && (
          <aside className="card customer-catalog-filters">
            <h2>Фільтри</h2>

            {filters}
          </aside>
        )}

        <main
          className={
            isAdminOrManager
              ? "book-card-box"
              : "book-card-box customer-books-area"
          }
        >
          <Message
            text={message}
            type={messageType}
          />

          {filteredBooks.length === 0 && !message && (
            <p>Книг не знайдено</p>
          )}

          <div className="grid">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
              />
            ))}
          </div>
        </main>

        <CatalogSidebar
          isAdminOrManager={isAdminOrManager}
          popular={popular}
          recommended={recommended}
          mlRecommended={[]}
          filters={filters}
        />
      </div>
    </div>
  )

  if (insideAdminLayout) {
    return content
  }

  return <div className="page">{content}</div>
}
