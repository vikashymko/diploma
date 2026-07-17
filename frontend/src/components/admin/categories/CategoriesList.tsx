import type { Category } from "../../../types/book"

type CategoriesListProps = {
  filteredCategories: Category[]
  paginatedCategories: Category[]

  search: string
  setSearch: React.Dispatch<React.SetStateAction<string>>

  currentPage: number
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>

  totalPages: number

  onEdit: (category: Category) => void
  onDelete: (id: number) => void
}

export default function CategoriesList({
  filteredCategories,
  paginatedCategories,

  search,
  setSearch,

  currentPage,
  setCurrentPage,

  totalPages,

  onEdit,
  onDelete,
}: CategoriesListProps) {
  return (
    <div className="admin-categories-card">
      <div className="admin-categories-toolbar">
        <div className="admin-categories-title">
          <h2>Усі категорії</h2>

          <span>{filteredCategories.length} категорій</span>
        </div>

        <div className="admin-categories-actions">
          <input
            placeholder="Пошук категорії..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {paginatedCategories.length > 0 ? (
        <div className="admin-categories-grid">
          {paginatedCategories.map((category) => (
            <div key={category.id} className="admin-category-card">
              <div className="admin-category-content">
                <div className="admin-category-icon">
                  {category.icon || "📚"}
                </div>

                <div>
                  <h3>{category.name}</h3>
                </div>
              </div>

              <div className="admin-category-buttons">
                <button
                  type="button"
                  className="edit-button"
                  onClick={() => onEdit(category)}
                >
                  ✎ Редагувати
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => onDelete(category.id)}
                >
                  🗑 Видалити
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-categories">
          Категорій не знайдено
        </div>
      )}

      {totalPages > 1 && (
        <div className="admin-categories-pagination">
          <button
            type="button"
            className="secondary-button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((page) => page - 1)}
          >
            ←
          </button>

          {Array.from({ length: totalPages }).map((_, index) => {
            const page = index + 1

            return (
              <button
                key={page}
                type="button"
                className={
                  currentPage === page
                    ? "page-button active"
                    : "page-button"
                }
                onClick={() => setCurrentPage(page)}
              >
                {page}
              </button>
            )
          })}

          <button
            type="button"
            className="secondary-button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((page) => page + 1)}
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}