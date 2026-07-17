import { useMemo, useState } from "react"
import type { Book, Category } from "../types/book"
import type { OpenedSections } from "../components/catalog/FilterSection"

type BookWithRating = Book & {
  rating?: number
}

type UseCatalogFiltersProps = {
  books: BookWithRating[]
}

export default function useCatalogFilters({
  books,
}: UseCatalogFiltersProps) {
  const [minPrice, setMinPrice] = useState("")
  const [maxPrice, setMaxPrice] = useState("")
  const [minYear, setMinYear] = useState("")
  const [maxYear, setMaxYear] = useState("")

  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([])
  const [selectedCoverTypes, setSelectedCoverTypes] = useState<string[]>([])
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([])
  const [selectedRatings, setSelectedRatings] = useState<number[]>([])

  const [openedSections, setOpenedSections] = useState<OpenedSections>({
    price: false,
    year: false,
    genre: false,
    cover: false,
    language: false,
    rating: false,
  })

  const languages = useMemo(() => {
    return Array.from(
      new Set(
        books
          .map((book) => book.language)
          .filter((language): language is string =>
            Boolean(language?.trim())
          )
      )
    )
  }, [books])

  const coverTypes = useMemo(() => {
    return Array.from(
      new Set(
        books
          .map((book) => book.coverType)
          .filter((coverType): coverType is string =>
            Boolean(coverType?.trim())
          )
      )
    )
  }, [books])

  const checkedMinPrice = minPrice === "" ? 0 : Number(minPrice)
  const checkedMaxPrice = maxPrice === "" ? Infinity : Number(maxPrice)

  const checkedMinYear = minYear === "" ? 0 : Number(minYear)
  const checkedMaxYear = maxYear === "" ? Infinity : Number(maxYear)

  const priceNegativeError =
    (minPrice !== "" && Number(minPrice) < 0) ||
    (maxPrice !== "" && Number(maxPrice) < 0)

  const yearNegativeError =
    (minYear !== "" && Number(minYear) < 0) ||
    (maxYear !== "" && Number(maxYear) < 0)

  const priceHasError =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice)

  const yearHasError =
    minYear !== "" &&
    maxYear !== "" &&
    Number(minYear) > Number(maxYear)

  const toggleSection = (section: keyof OpenedSections) => {
    setOpenedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const clearFilters = () => {
    setMinPrice("")
    setMaxPrice("")
    setMinYear("")
    setMaxYear("")
    setSelectedCategoryIds([])
    setSelectedCoverTypes([])
    setSelectedLanguages([])
    setSelectedRatings([])
  }

  const filteredBooks = useMemo(() => {
    if (
      priceHasError ||
      yearHasError ||
      priceNegativeError ||
      yearNegativeError
    ) {
      return []
    }

    return books.filter((book) => {
      const bookPrice = Number(book.price ?? 0)
      const bookYear = Number(book.publicationYear ?? 0)
      const bookRating = Number(book.rating ?? 0)

      const matchesPrice =
        bookPrice >= checkedMinPrice &&
        bookPrice <= checkedMaxPrice

      const matchesYear =
        bookYear >= checkedMinYear &&
        bookYear <= checkedMaxYear

      const matchesCategory =
        selectedCategoryIds.length === 0 ||
        (book.categories || []).some((category: Category) =>
          selectedCategoryIds.includes(category.id)
        )

      const matchesCoverType =
        selectedCoverTypes.length === 0 ||
        selectedCoverTypes.includes(book.coverType || "")

      const matchesLanguage =
        selectedLanguages.length === 0 ||
        selectedLanguages.includes(book.language || "")

      const matchesRating =
        selectedRatings.length === 0 ||
        selectedRatings.some((rating) => bookRating >= rating)

      return (
        matchesPrice &&
        matchesYear &&
        matchesCategory &&
        matchesCoverType &&
        matchesLanguage &&
        matchesRating
      )
    })
  }, [
    books,
    checkedMinPrice,
    checkedMaxPrice,
    checkedMinYear,
    checkedMaxYear,
    selectedCategoryIds,
    selectedCoverTypes,
    selectedLanguages,
    selectedRatings,
    priceHasError,
    yearHasError,
    priceNegativeError,
    yearNegativeError,
  ])

  return {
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

    openedSections,
    toggleSection,

    languages,
    coverTypes,

    priceNegativeError,
    yearNegativeError,

    priceHasError,
    yearHasError,

    clearFilters,

    filteredBooks,
  }
}