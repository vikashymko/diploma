import { Link } from "react-router-dom"
import type { Author } from "../../../types/book"

type AuthorsListProps = {
  allAuthors: Author[]
  filteredAuthors: Author[]
  authorSearch: string
  setAuthorSearch: React.Dispatch<React.SetStateAction<string>>
  onEditAuthor: (author: Author) => void
  onDeleteAuthor: (authorId: number) => void
}

export default function AuthorsList({
  allAuthors,
  filteredAuthors,
  authorSearch,
  setAuthorSearch,
  onEditAuthor,
  onDeleteAuthor,
}: AuthorsListProps) {
  return (
    <>
      <hr className="admin-authors-divider" />

      <div className="admin-authors-toolbar">
        <div className="admin-authors-title">
          <h2>Усі автори</h2>

          <span>
            {filteredAuthors.length}{" "}
            {filteredAuthors.length === 1
              ? "автор"
              : filteredAuthors.length < 5
              ? "автори"
              : "авторів"}
          </span>
        </div>

        <input
          type="text"
          placeholder="Пошук автора..."
          value={authorSearch}
          onChange={(e) => setAuthorSearch(e.target.value)}
          className="admin-authors-search"
        />
      </div>

      {allAuthors.length === 0 ? (
        <p>Авторів поки немає</p>
      ) : (
        <div className="admin-authors-list">
          {filteredAuthors.map((author) => (
            <Link
              key={author.id}
              to={`/authors/${author.id}`}
              className="admin-author-card-link"
            >
              <div className="admin-author-card">
                {author.photoUrl ? (
                  <img
                    src={author.photoUrl}
                    alt={author.name}
                    className="admin-author-card-photo"
                  />
                ) : (
                  <div className="admin-author-card-photo-placeholder">
                    Нема фото
                  </div>
                )}

                <div className="admin-author-card-info">
                  <h3>{author.name}</h3>

                  <p>
                    {author.bio
                      ? author.bio.length > 160
                        ? `${author.bio.slice(0, 160)}...`
                        : author.bio
                      : "Біографія не додана"}
                  </p>
                </div>

                <div className="admin-category-buttons">
                  <button
                    type="button"
                    className="edit-button"
                    onClick={(e) => {
                      e.preventDefault()
                      onEditAuthor(author)
                    }}
                  >
                    ✎ Редагувати
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={(e) => {
                      e.preventDefault()
                      onDeleteAuthor(author.id)
                    }}
                  >
                    🗑 Видалити
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}