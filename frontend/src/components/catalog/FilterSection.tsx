import type { ReactNode } from "react"

export type OpenedSections = {
  price: boolean
  year: boolean
  genre: boolean
  cover: boolean
  language: boolean
  rating: boolean
}

type FilterSectionProps = {
  title: string
  sectionKey: keyof OpenedSections
  isOpened: boolean
  toggleSection: (section: keyof OpenedSections) => void
  children: ReactNode
}

export default function FilterSection({
  title,
  sectionKey,
  isOpened,
  toggleSection,
  children,
}: FilterSectionProps) {
  return (
    <div className="filter-section">
      <button
        type="button"
        onClick={() => toggleSection(sectionKey)}
        className={`filter-section-button ${isOpened ? "opened" : ""}`}
      >
        <h3>{title}</h3>

        <span className={isOpened ? "opened" : ""}>⌃</span>
      </button>

      {isOpened && children}
    </div>
  )
}