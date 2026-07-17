import type { Author } from "../../../types/book"

type SimilarAuthorsWarningProps = {
  similarAuthors: Author[]
  onUseExistingAuthor: (author: Author) => void
}

export default function SimilarAuthorsWarning({
  similarAuthors,
  onUseExistingAuthor,
}: SimilarAuthorsWarningProps) {
  if (similarAuthors.length === 0) return null

  return (
    <div className="similar-authors-warning">
      <h3>Можливо, такий автор уже є</h3>

      {similarAuthors.map((author) => (
        <div key={author.id} className="similar-author-item">
          {author.photoUrl && (
            <img
              src={author.photoUrl}
              alt={author.name}
              className="similar-author-photo"
            />
          )}

          <div className="similar-author-info">
            <b>{author.name}</b>
            <p>Такий автор уже є в системі</p>
          </div>

          <button type="button" onClick={() => onUseExistingAuthor(author)}>
            Вибрати цього автора
          </button>
        </div>
      ))}
    </div>
  )
}