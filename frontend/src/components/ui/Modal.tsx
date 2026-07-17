import type { ReactNode } from "react"

type ModalProps = {
  title?: string
  children: ReactNode
  onClose: () => void
  width?: string
}

export default function Modal({
  title,
  children,
  onClose,
  width = "min(900px, 95vw)",
}: ModalProps) {
  return (
    <div className="modal-overlay">
      <div
        className="modal modal-width"
        style={
          {
            "--modal-width": width,
          } as React.CSSProperties
        }
      >
        <div className="modal-header">
          {title && <h2>{title}</h2>}

          <button
            type="button"
            className="modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}