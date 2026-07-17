import type { Author } from "../../../types/book"
import { normalizeText } from "../../../utils/searchUtils"

type BookAuthorSelectProps = {
  authors: Author[]
  authorId: string
  setAuthorId: (value: string) => void
  authorSearch: string
  setAuthorSearch: (value: string) => void
}

const isAuthorMatched = (authorName: string, search: string) => {
  const normalizedName = normalizeText(authorName)
  const normalizedSearch = normalizeText(search)

  if (!normalizedSearch) return true

  const searchWords = normalizedSearch.split(" ").filter(Boolean)

  return searchWords.every((word) => normalizedName.includes(word))
}

export default function BookAuthorSelect({
  authors,
  authorId,
  setAuthorId,
  authorSearch,
  setAuthorSearch,
}: BookAuthorSelectProps) {
  const filteredAuthors = [...authors]
    .filter((author) => isAuthorMatched(author.name, authorSearch))
    .sort((a, b) =>
      a.name.localeCompare(b.name, "uk", {
        sensitivity: "base",
      })
    )

  return (
    <div className="book-author-select">
      <div className="book-author-select-header">
        <div>
          <p className="book-author-select-title">
            Автор
          </p>
        </div>

        <span className="book-author-select-badge">
          {authorId ? "Обрано" : "Не обрано"}
        </span>
      </div>

      <input
        type="text"
        placeholder="Пошук автора..."
        value={authorSearch}
        onChange={(e) => setAuthorSearch(e.target.value)}
        className="book-author-search"
      />

      <div className="book-author-list">
        {filteredAuthors.length > 0 ? (
          filteredAuthors.map((author) => {
            const isSelected =
              String(author.id) === authorId

            return (
              <label
                key={author.id}
                className={
                  isSelected
                    ? "book-author-option selected"
                    : "book-author-option"
                }
              >
                <input
                  type="radio"
                  name="author"
                  checked={isSelected}
                  onChange={() =>
                    setAuthorId(String(author.id))
                  }
                  className="book-author-radio"
                />

                <span
                  className={
                    isSelected
                      ? "book-author-name selected"
                      : "book-author-name"
                  }
                >
                  {author.name}
                </span>
              </label>
            )
          })
        ) : (
          <div className="book-author-empty">
            Авторів не знайдено
          </div>
        )}
      </div>

      {authorId && (
        <button
          type="button"
          onClick={() => setAuthorId("")}
          className="book-author-clear"
        >
          Очистити вибраного автора
        </button>
      )}
    </div>
  )
}