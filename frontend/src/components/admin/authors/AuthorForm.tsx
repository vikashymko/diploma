import type { AuthorPhotoSuggestion } from "../../../api/authorPhotos"

type AuthorFormProps = {
  editingAuthorId: number | null

  name: string
  setName: React.Dispatch<React.SetStateAction<string>>

  bio: string
  setBio: React.Dispatch<React.SetStateAction<string>>

  photoUrl: string
  setPhotoUrl: React.Dispatch<React.SetStateAction<string>>

  photoSuggestions: AuthorPhotoSuggestion[]
  photoLoading: boolean

  onSearchPhotos: () => void
  onUploadPhoto: (e: React.ChangeEvent<HTMLInputElement>) => void
  onSubmit: (e: React.FormEvent) => void
  onClear: () => void
}

export default function AuthorForm({
  editingAuthorId,

  name,
  setName,

  bio,
  setBio,

  photoUrl,
  setPhotoUrl,

  photoSuggestions,
  photoLoading,

  onSearchPhotos,
  onUploadPhoto,
  onSubmit,
  onClear,
}: AuthorFormProps) {
  return (
    <form className="admin-author-form" onSubmit={onSubmit}>
      <div className="admin-author-form-grid">
        <div>
          <input
            placeholder="Ім'я автора"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <textarea
            placeholder="Біографія автора"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />

          <input
            placeholder="URL фото автора"
            value={photoUrl}
            onChange={(e) => setPhotoUrl(e.target.value)}
          />

          <div className="admin-author-photo-actions">
            <button type="button" onClick={onSearchPhotos}>
              {photoLoading ? "Пошук фото..." : "Знайти фото автора"}
            </button>

            <label className="secondary-button upload-author-label">
              Завантажити з пристрою

              <input
                type="file"
                accept="image/*"
                onChange={onUploadPhoto}
                className="author-hidden-input"
              />
            </label>
          </div>
        </div>

        <div className="admin-author-preview">
          {photoUrl ? (
            <img src={photoUrl} alt={name || "Фото автора"} />
          ) : (
            <div>Нема фото</div>
          )}
        </div>
      </div>

      {photoSuggestions.length > 0 && (
        <div className="admin-author-suggestions">
          <p>
            <b>Оберіть фото автора:</b>
          </p>

          <div className="admin-author-suggestions-grid">
            {photoSuggestions.map((photo) => (
              <button
                key={photo.photoUrl}
                type="button"
                className={
                  photoUrl === photo.photoUrl
                    ? "author-photo-card active"
                    : "author-photo-card"
                }
                onClick={() => setPhotoUrl(photo.photoUrl)}
              >
                <img src={photo.photoUrl} alt={photo.title} />

                <small>
                  <b>{photo.title}</b>
                </small>

                <small>{photo.source}</small>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="admin-author-form-buttons">
        <button type="submit">
          {editingAuthorId ? "Зберегти зміни" : "Додати автора"}
        </button>

        <button type="button" className="secondary-button" onClick={onClear}>
          Скасувати
        </button>
      </div>
    </form>
  )
}