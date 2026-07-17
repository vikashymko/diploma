import { Link } from "react-router-dom"
import type { SimilarBook } from "../../types/book"

type SmallBookCardProps = {
  book: SimilarBook
}

export default function SmallBookCard({ book }: SmallBookCardProps) {
  return (
    <Link to={`/books/${book.id}`} className="small-book-card-link">
      <div className="small-book-card">
        <img
          src={book.coverImageUrl}
          alt={book.title}
          className="small-book-card-image"
        />

        <div className="small-book-card-info">
          <b>{book.title}</b>
          <p>{book.authorName}</p>
          <p>{book.price} грн</p>
        </div>
      </div>
    </Link>
  )
}