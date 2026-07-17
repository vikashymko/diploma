type BookImageModalProps = {
  imageUrl: string
  title: string
  imageScale: number
  setImageScale: React.Dispatch<React.SetStateAction<number>>
  onClose: () => void
}

export default function BookImageModal({
  imageUrl,
  title,
  imageScale,
  setImageScale,
  onClose,
}: BookImageModalProps) {
  return (
    <div className="book-image-modal-overlay" onClick={onClose}>
      <button type="button" className="book-image-modal-close" onClick={onClose}>
        ×
      </button>

      <img
        src={imageUrl}
        alt={title}
        className="book-image-modal-img"
        style={{ transform: `scale(${imageScale})` }}
        onClick={(e) => e.stopPropagation()}
      />

      <div
        className="book-image-modal-controls"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setImageScale((scale) => Math.max(0.5, scale - 0.25))}
        >
          −
        </button>

        <span>{Math.round(imageScale * 100)}%</span>

        <button
          type="button"
          onClick={() => setImageScale((scale) => Math.min(3, scale + 0.25))}
        >
          +
        </button>

        <button type="button" onClick={() => setImageScale(1)}>
          100%
        </button>
      </div>
    </div>
  )
}