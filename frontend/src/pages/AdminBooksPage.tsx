import { useEffect, useState } from "react"
import { getBooks } from "../api/books"
import { deleteBook } from "../api/booksAdmin"
import type { Book } from "../types/book"
import { getErrorMsg } from "../utils/errorMessage"
import AdminBooksTable from "../components/admin/books/AdminBooksTable"
import ImagePreviewModal from "../components/admin/books/ImagePreviewModal"
import { normalizeText } from "../utils/searchUtils"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

export default function AdminBooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [previewScale, setPreviewScale] = useState(1)
  const [search, setSearch] = useState("")

  const { message, messageType, showMessage } = useMessage()

  const loadBooks = () => {
    getBooks({})
      .then(setBooks)
      .catch(() =>
        showMessage("Не вдалося завантажити книги", "error")
      )
  }

  useEffect(() => {
    loadBooks()
  }, [])

  const handleDelete = async (id: number) => {
    if (!confirm("Видалити книгу?")) return

    try {
      await deleteBook(id)
      loadBooks()
      showMessage("Книгу видалено", "success")
    } catch (error) {
      showMessage(
        getErrorMsg(error, "Не вдалося видалити книгу"),
        "error"
      )
    }
  }

  const filteredBooks = books.filter((book) => {
    if (!search.trim()) return true

    const normalizedSearch = normalizeText(search)

    const searchableText = normalizeText(`
      ${book.title || ""}
      ${book.author?.name || ""}
      ${book.isbn || ""}
    `)

    const searchWords = normalizedSearch.split(" ").filter(Boolean)

    return searchWords.every((word) =>
      searchableText.includes(word)
    )
  })

  return (
    <div className="admin-books-page">
      <div className="admin-books-header">
        <div>
          <h1>Адмінка — книги</h1>
          <p>
            Керуйте книгами, редагуйте інформацію та кількість на складі.
          </p>
        </div>

        <input
          type="text"
          placeholder="Пошук за назвою, автором або ISBN..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="admin-books-search"
        />
      </div>

      <Message text={message} type={messageType} />

      <AdminBooksTable
        books={filteredBooks}
        onDelete={handleDelete}
        onPreviewImage={(imageUrl) => {
          setPreviewImage(imageUrl)
          setPreviewScale(1)
        }}
      />

      {previewImage && (
        <ImagePreviewModal
          imageUrl={previewImage}
          previewScale={previewScale}
          setPreviewScale={setPreviewScale}
          onClose={() => setPreviewImage(null)}
        />
      )}
    </div>
  )
}