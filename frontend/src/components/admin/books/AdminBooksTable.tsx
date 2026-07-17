import { Link } from "react-router-dom"
import type { Book } from "../../../types/book"

type AdminBooksTableProps = {
  books: Book[]
  onDelete: (id: number) => void
  onPreviewImage: (imageUrl: string) => void
}

export default function AdminBooksTable({
  books,
  onDelete,
  onPreviewImage,
}: AdminBooksTableProps) {
  return (
    <div className="admin-books-table-card">
      <table className="admin-books-table">
        <thead>
          <tr>
            <th>Зображення</th>
            <th>ISBN</th>
            <th>Назва книги</th>
            <th>Автор</th>
            <th>На складі</th>
            <th>Дії</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>
                {book.coverImageUrl ? (
                  <button
                    type="button"
                    className="book-cover-button"
                    onClick={() => onPreviewImage(book.coverImageUrl)}
                  >
                    <img src={book.coverImageUrl} alt={book.title} />
                  </button>
                ) : (
                  <div className="book-cover-placeholder">—</div>
                )}
              </td>

              <td>{book.isbn || "—"}</td>

              <td className="book-title-cell">{book.title}</td>

              <td>{book.author?.name || book.authorName || "—"}</td>

              <td>
                <span className="stock-badge">
                  {book.stockQuantity ?? 0}
                </span>
              </td>

              <td>
                <div className="admin-books-actions">
                  <Link
                    to={`/admin/books/edit/${book.id}`}
                    className="table-icon-button edit"
                    title="Редагувати"
                  >
                    ✎
                  </Link>

                  <button
                    type="button"
                    className="table-icon-button delete"
                    title="Видалити"
                    onClick={() => onDelete(book.id)}
                  >
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}

          {books.length === 0 && (
            <tr>
              <td colSpan={6} className="empty-books">
                Книг поки немає
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}