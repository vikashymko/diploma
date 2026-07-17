import type { Category } from "../../../types/book"
import { normalizeText } from "../../../utils/searchUtils"

type BookCategoryPickerProps = {
  categories: Category[]
  selectedCategoryIds: number[]
  setSelectedCategoryIds: React.Dispatch<React.SetStateAction<number[]>>
  categorySearch: string
  setCategorySearch: (value: string) => void
}

const isCategoryMatched = (categoryName: string, search: string) => {
  const normalizedName = normalizeText(categoryName)
  const normalizedSearch = normalizeText(search)

  if (!normalizedSearch) return true

  const searchWords = normalizedSearch.split(" ").filter(Boolean)

  return searchWords.every((word) => normalizedName.includes(word))
}

export default function BookCategoryPicker({
  categories,
  selectedCategoryIds,
  setSelectedCategoryIds,
  categorySearch,
  setCategorySearch,
}: BookCategoryPickerProps) {
  const filteredCategories = [...categories]
    .filter((category) => isCategoryMatched(category.name, categorySearch))
    .sort((a, b) =>
      a.name.localeCompare(b.name, "uk", {
        sensitivity: "base",
      })
    )

  const toggleCategory = (categoryId: number) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    )
  }

  return (
    <div className="book-category-picker">
      <div className="book-category-picker-header">
        <div>
          <p className="book-category-picker-title">
            Категорії
          </p>
        </div>

        <span className="book-category-picker-badge">
          Обрано: {selectedCategoryIds.length}
        </span>
      </div>

      <input
        type="text"
        placeholder="Пошук категорії..."
        value={categorySearch}
        onChange={(e) => setCategorySearch(e.target.value)}
        className="book-category-search"
      />

      <div className="book-category-list">
        {filteredCategories.length > 0 ? (
          filteredCategories.map((category) => {
            const isSelected =
              selectedCategoryIds.includes(category.id)

            return (
              <label
                key={category.id}
                className={
                  isSelected
                    ? "book-category-option selected"
                    : "book-category-option"
                }
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleCategory(category.id)}
                  className="book-category-checkbox"
                />

                <span
                  className={
                    isSelected
                      ? "book-category-name selected"
                      : "book-category-name"
                  }
                >
                  {category.name}
                </span>
              </label>
            )
          })
        ) : (
          <div className="book-category-empty">
            Категорій не знайдено
          </div>
        )}
      </div>

      {selectedCategoryIds.length > 0 && (
        <button
          type="button"
          onClick={() => setSelectedCategoryIds([])}
          className="book-category-clear"
        >
          Очистити вибрані категорії
        </button>
      )}
    </div>
  )
}