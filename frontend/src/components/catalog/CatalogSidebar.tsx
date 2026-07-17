import type { SimilarBook } from "../../types/book"
import SmallBookCard from "./SmallBookCard"

type CatalogSidebarProps = {
  isAdminOrManager: boolean
  popular: SimilarBook[]
  recommended: SimilarBook[]
  mlRecommended: SimilarBook[]
  filters?: React.ReactNode
}

export default function CatalogSidebar({
  isAdminOrManager,
  popular,
  recommended,
  mlRecommended,
  filters,
}: CatalogSidebarProps) {
  return (
    <aside className={isAdminOrManager ? "catalog-admin-sidebar" : "customer-catalog-sidebar"}>
      {isAdminOrManager && filters && (
        <section className="card">
          <h2>Фільтри</h2>
          {filters}
        </section>
      )}

      {popular.length > 0 && (
        <section className="card">
          <h2>Популярні книги</h2>
          <div className="catalog-sidebar-books">
            {popular.slice(0, 4).map((book) => (
              <SmallBookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      {!isAdminOrManager && recommended.length > 0 && (
        <section className="card">
          <h2>Рекомендовано</h2>
          <div className="catalog-sidebar-books">
            {recommended.map((book) => (
              <SmallBookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      {!isAdminOrManager && mlRecommended.length > 0 && (
        <section className="card">
          <h2>Для вас</h2>
          <div className="catalog-sidebar-books">
            {mlRecommended.slice(0, 4).map((book) => (
              <SmallBookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
    </aside>
  )
}