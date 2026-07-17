import { Link } from "react-router-dom"
import type { Book } from "../../types/book"

type BookInfoSectionProps = {
  book: Book
  showMoreInfo: boolean
  setShowMoreInfo: React.Dispatch<React.SetStateAction<boolean>>
}

const hasValue = (value?: string | number | null) => {
  return value !== undefined && value !== null && String(value).trim() !== ""
}

export default function BookInfoSection({
  book,
  showMoreInfo,
  setShowMoreInfo,
}: BookInfoSectionProps) {
  const hasAuthor = book.author || hasValue(book.authorName)
  const hasCategories = book.categories && book.categories.length > 0

  return (
    <>
      {hasAuthor && (
        <p>
          <b>Автор</b>

          {book.author ? (
            <Link
              to={`/authors/${book.author.id}`}
              state={{
                fromBookId: book.id,
                fromBookTitle: book.title,
              }}
            >
              {book.authorName || book.author.name}
            </Link>
          ) : (
            <span>{book.authorName}</span>
          )}
        </p>
      )}

      {hasValue(book.publisher) && (
        <p>
          <b>Видавництво</b>
          <span>{book.publisher}</span>
        </p>
      )}

      {hasValue(book.publicationYear) && (
        <p>
          <b>Рік видання</b>
          <span>{book.publicationYear}</span>
        </p>
      )}

      {showMoreInfo && (
        <>
          {hasValue(book.language) && (
            <p>
              <b>Мова</b>
              <span>{book.language}</span>
            </p>
          )}

          {hasValue(book.pageCount) && (
            <p>
              <b>К-сть сторінок</b>
              <span>{book.pageCount}</span>
            </p>
          )}

          {hasCategories && (
            <p>
              <b>Категорії</b>
              <span>
                {book.categories.map((category) => category.name).join(", ")}
              </span>
            </p>
          )}

          {hasValue(book.isbn) && (
            <p>
              <b>ISBN</b>
              <span>{book.isbn}</span>
            </p>
          )}

          {hasValue(book.series) && (
            <p>
              <b>Серія</b>
              <span>{book.series}</span>
            </p>
          )}

          {hasValue(book.coverType) && (
            <p>
              <b>Тип обкладинки</b>
              <span>{book.coverType}</span>
            </p>
          )}
        </>
      )}

      <button
        type="button"
        className="show-more-book-info"
        onClick={() => setShowMoreInfo((prev) => !prev)}
      >
        {showMoreInfo ? "Сховати" : "Показати все"}
        <span>{showMoreInfo ? "⌃" : "⌄"}</span>
      </button>

      <div className="book-annotation">
        <h3>
          Анотація "{book.title}"
          {book.author ? `, ${book.author.name}` : ""}
        </h3>

        <p>{book.description || "Опис поки не додано"}</p>
      </div>
    </>
  )
}