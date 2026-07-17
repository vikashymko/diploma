import { useState } from "react"
import type { Category } from "../../types/book"
import FilterSection, { type OpenedSections } from "./FilterSection"
import AppIcon from "../AppIcon"
import starIcon from "../../icons/star.png"

type CatalogFiltersProps = {
  categories: Category[]
  coverTypes: string[]
  languages: string[]

  openedSections: OpenedSections
  toggleSection: (section: keyof OpenedSections) => void

  minPrice: string
  setMinPrice: React.Dispatch<React.SetStateAction<string>>

  maxPrice: string
  setMaxPrice: React.Dispatch<React.SetStateAction<string>>

  minYear: string
  setMinYear: React.Dispatch<React.SetStateAction<string>>

  maxYear: string
  setMaxYear: React.Dispatch<React.SetStateAction<string>>

  selectedCategoryIds: number[]
  setSelectedCategoryIds: React.Dispatch<React.SetStateAction<number[]>>

  selectedCoverTypes: string[]
  setSelectedCoverTypes: React.Dispatch<React.SetStateAction<string[]>>

  selectedLanguages: string[]
  setSelectedLanguages: React.Dispatch<React.SetStateAction<string[]>>

  selectedRatings: number[]
  setSelectedRatings: React.Dispatch<React.SetStateAction<number[]>>

  priceHasError: boolean
  yearHasError: boolean
  priceNegativeError: boolean
  yearNegativeError: boolean

  clearFilters: () => void
}

export default function CatalogFilters({
  categories,
  coverTypes,
  languages,

  openedSections,
  toggleSection,

  minPrice,
  setMinPrice,

  maxPrice,
  setMaxPrice,

  minYear,
  setMinYear,

  maxYear,
  setMaxYear,

  selectedCategoryIds,
  setSelectedCategoryIds,

  selectedCoverTypes,
  setSelectedCoverTypes,

  selectedLanguages,
  setSelectedLanguages,

  selectedRatings,
  setSelectedRatings,

  priceHasError,
  yearHasError,
  priceNegativeError,
  yearNegativeError,

  clearFilters,
}: CatalogFiltersProps) {
  const [categorySearch, setCategorySearch] = useState("")

  const filteredCategories = categories
  .filter((category) =>
    category.name.toLowerCase().includes(categorySearch.toLowerCase().trim())
  )
  .sort((a, b) =>
    a.name.localeCompare(b.name, "uk", { sensitivity: "base" })
  )

  const toggleNumberFilter = (
    value: number,
    selectedValues: number[],
    setSelectedValues: (values: number[]) => void
  ) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter((item) => item !== value))
    } else {
      setSelectedValues([...selectedValues, value])
    }
  }

  const toggleStringFilter = (
    value: string,
    selectedValues: string[],
    setSelectedValues: (values: string[]) => void
  ) => {
    if (selectedValues.includes(value)) {
      setSelectedValues(selectedValues.filter((item) => item !== value))
    } else {
      setSelectedValues([...selectedValues, value])
    }
  }

  return (
    <>
      <FilterSection
        title="Ціна"
        sectionKey="price"
        isOpened={openedSections.price}
        toggleSection={toggleSection}
      >
        <div className="catalog-filter-grid">
          <input
            type="number"
            placeholder="від"
            value={minPrice}
            min={0}
            onChange={(e) => setMinPrice(e.target.value)}
            className="catalog-filter-input"
          />

          <input
            type="number"
            placeholder="до"
            value={maxPrice}
            min={0}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="catalog-filter-input"
          />
        </div>

        {priceHasError && (
          <small className="catalog-filter-error">
            Мінімальна ціна не може бути більшою за максимальну
          </small>
        )}

        {priceNegativeError && (
          <small className="catalog-filter-error">
            Ціна не може бути від’ємною
          </small>
        )}
      </FilterSection>

      <FilterSection
        title="Рік"
        sectionKey="year"
        isOpened={openedSections.year}
        toggleSection={toggleSection}
      >
        <div className="catalog-filter-grid">
          <input
            type="number"
            placeholder="від"
            value={minYear}
            min={0}
            onChange={(e) => setMinYear(e.target.value)}
            className="catalog-filter-input"
          />

          <input
            type="number"
            placeholder="до"
            value={maxYear}
            min={0}
            onChange={(e) => setMaxYear(e.target.value)}
            className="catalog-filter-input"
          />
        </div>

        {yearHasError && (
          <small className="catalog-filter-error">
            Мінімальний рік не може бути більшим за максимальний
          </small>
        )}

        {yearNegativeError && (
          <small className="catalog-filter-error">
            Рік не може бути від’ємним
          </small>
        )}
      </FilterSection>

      <FilterSection
        title="Категорії"
        sectionKey="genre"
        isOpened={openedSections.genre}
        toggleSection={toggleSection}
      >
        <input
          type="text"
          placeholder="Пошук жанру..."
          value={categorySearch}
          onChange={(e) => setCategorySearch(e.target.value)}
          className="catalog-filter-input catalog-filter-search-input"
        />

        <div className="catalog-filter-genre-list">
          {filteredCategories.length === 0 && (
            <p className="catalog-filter-empty">Жанрів не знайдено</p>
          )}

          {filteredCategories.map((category) => (
            <label key={category.id} className="catalog-filter-checkbox">
              <input
                type="checkbox"
                checked={selectedCategoryIds.includes(category.id)}
                onChange={() =>
                  toggleNumberFilter(
                    category.id,
                    selectedCategoryIds,
                    setSelectedCategoryIds
                  )
                }
              />

              {category.name}
            </label>
          ))}
        </div>
      </FilterSection>

      <FilterSection
        title="Тип обкладинки"
        sectionKey="cover"
        isOpened={openedSections.cover}
        toggleSection={toggleSection}
      >
        {coverTypes.length === 0 && <p>Немає варіантів</p>}

        {coverTypes.map((coverType) => (
          <label key={coverType} className="catalog-filter-checkbox">
            <input
              type="checkbox"
              checked={selectedCoverTypes.includes(coverType)}
              onChange={() =>
                toggleStringFilter(
                  coverType,
                  selectedCoverTypes,
                  setSelectedCoverTypes
                )
              }
            />

            {coverType}
          </label>
        ))}
      </FilterSection>

      <FilterSection
        title="Мова"
        sectionKey="language"
        isOpened={openedSections.language}
        toggleSection={toggleSection}
      >
        {languages.length === 0 && <p>Немає варіантів</p>}

        {languages.map((language) => (
          <label key={language} className="catalog-filter-checkbox">
            <input
              type="checkbox"
              checked={selectedLanguages.includes(language)}
              onChange={() =>
                toggleStringFilter(
                  language,
                  selectedLanguages,
                  setSelectedLanguages
                )
              }
            />

            {language}
          </label>
        ))}
      </FilterSection>

      <FilterSection
        title="Рейтинг"
        sectionKey="rating"
        isOpened={openedSections.rating}
        toggleSection={toggleSection}
      >
        {[5, 4, 3, 2, 1].map((rating) => (
          <label key={rating} className="catalog-filter-checkbox">
            <input
              type="checkbox"
              checked={selectedRatings.includes(rating)}
              onChange={() =>
                toggleNumberFilter(
                  rating,
                  selectedRatings,
                  setSelectedRatings
                )
              }
            />

            <span className="rating-label">
              {rating}
              <AppIcon src={starIcon} alt="Рейтинг" size={14} />
            </span>
          </label>
        ))}
      </FilterSection>

      <button
        type="button"
        onClick={clearFilters}
        className="catalog-clear-filters-button"
      >
        Очистити фільтри
      </button>
    </>
  )
}