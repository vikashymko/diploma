import { categoryIcons } from "../../../hooks/useAdminCategories"

type CategoryFormProps = {
  editingId: number | null
  name: string
  setName: React.Dispatch<React.SetStateAction<string>>
  icon: string
  setIcon: React.Dispatch<React.SetStateAction<string>>
  onSubmit: (e: React.FormEvent) => Promise<void>
  onClear: () => void
}

export default function CategoryForm({
  editingId,
  name,
  setName,
  icon,
  setIcon,
  onSubmit,
  onClear,
}: CategoryFormProps) {
  return (
    <form className="admin-category-form" onSubmit={onSubmit}>
      <div className="admin-category-form-row">
        <input
          placeholder="Назва категорії..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <div className="admin-icon-section">
          <p>Іконка категорії</p>

          <div className="category-icon-picker">
            {categoryIcons.map((categoryIcon) => (
              <button
                key={categoryIcon}
                type="button"
                className={
                  icon === categoryIcon
                    ? "icon-option active"
                    : "icon-option"
                }
                onClick={() => setIcon(categoryIcon)}
              >
                {categoryIcon}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="admin-category-form-buttons">
        <button type="submit">
          {editingId ? "Зберегти зміни" : "Додати категорію"}
        </button>

        <button
          type="button"
          className="secondary-button"
          onClick={onClear}
        >
          Скасувати
        </button>
      </div>
    </form>
  )
}