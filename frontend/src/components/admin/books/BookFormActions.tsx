type BookFormActionsProps = {
  isEdit: boolean
  onClear: () => void
}

export default function BookFormActions({
  isEdit,
  onClear,
}: BookFormActionsProps) {
  return (
    <div className="admin-book-form-actions">
      <button type="submit">
        {isEdit ? "Зберегти зміни" : "Додати книгу"}
      </button>

      <button
        type="button"
        onClick={onClear}
      >
        Очистити форму
      </button>
    </div>
  )
}