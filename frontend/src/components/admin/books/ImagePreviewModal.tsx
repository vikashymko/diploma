type ImagePreviewModalProps = {
  imageUrl: string
  previewScale: number
  setPreviewScale: React.Dispatch<React.SetStateAction<number>>
  onClose: () => void
}

export default function ImagePreviewModal({
  imageUrl,
  previewScale,
  setPreviewScale,
  onClose,
}: ImagePreviewModalProps) {
  return (
    <div className="image-preview-overlay" onClick={onClose}>
      <div
        className="image-preview-controls"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setPreviewScale((scale) => Math.max(0.5, scale - 0.25))}
        >
          −
        </button>

        <span>{Math.round(previewScale * 100)}%</span>

        <button
          type="button"
          onClick={() => setPreviewScale((scale) => Math.min(3, scale + 0.25))}
        >
          +
        </button>

        <button type="button" onClick={() => setPreviewScale(1)}>
          100%
        </button>

        <button type="button" onClick={onClose}>
          ×
        </button>
      </div>

      <img
        src={imageUrl}
        alt="Збільшене зображення книги"
        className="image-preview"
        style={{
          transform: `scale(${previewScale})`,
        }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}