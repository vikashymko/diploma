import type { ChangeEvent } from "react"
import type { CoverSuggestion } from "../../../api/bookCovers"

type BookCoverPickerProps = {
  coverImageUrl: string
  setCoverImageUrl: (value: string) => void
  coverSuggestions: CoverSuggestion[]
  coverSearchLoading: boolean
  onSearchCovers: () => void
  onUploadCover: (e: ChangeEvent<HTMLInputElement>) => void
  onClearCover: () => void
  onApplyCoverSuggestion: (cover: CoverSuggestion) => void
}

export default function BookCoverPicker({
  coverImageUrl,
  setCoverImageUrl,
  coverSuggestions,
  coverSearchLoading,
  onSearchCovers,
  onUploadCover,
  onClearCover,
  onApplyCoverSuggestion,
}: BookCoverPickerProps) {
  return (
    <div className="book-cover-picker">
      <input
        placeholder="URL обкладинки"
        value={coverImageUrl}
        onChange={(e) => setCoverImageUrl(e.target.value)}
      />

      <div className="book-cover-actions">
        <button
          type="button"
          onClick={onSearchCovers}
        >
          {coverSearchLoading
            ? "Пошук..."
            : "Знайти обкладинки"}
        </button>

        <label className="book-cover-upload-label">
          Вибрати файл

          <input
            type="file"
            accept="image/*"
            onChange={onUploadCover}
            className="book-cover-hidden-input"
          />
        </label>

        <button
          type="button"
          onClick={onClearCover}
        >
          Скасувати вибір зображення
        </button>
      </div>

      {coverImageUrl && (
        <img
          src={coverImageUrl}
          alt="Обкладинка"
          className="book-cover-preview"
        />
      )}

      {coverSuggestions.length > 0 && (
        <div>
          <p>
            <b>
              Оберіть обкладинку. Дані підтягнуться
              в поля, їх можна змінити вручну:
            </b>
          </p>

          <div className="book-cover-suggestions-grid">
            {coverSuggestions.map((cover) => (
              <div
                key={`${cover.source}-${cover.coverUrl}`}
                onClick={() =>
                  onApplyCoverSuggestion(cover)
                }
                className={
                  coverImageUrl === cover.coverUrl
                    ? "book-cover-card active"
                    : "book-cover-card"
                }
              >
                <img
                  src={cover.coverUrl}
                  alt={cover.title}
                  className="book-cover-card-image"
                />

                <small>
                  <b>{cover.title}</b>
                </small>

                {cover.authorName && (
                  <small>
                    {" "}
                    — {cover.authorName}
                  </small>
                )}

                <br />

                <small className="book-cover-source">
                  {cover.source}
                </small>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}