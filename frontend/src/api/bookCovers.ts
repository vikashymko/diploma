import api from "./axios"

export type CoverSuggestion = {
  title: string
  authorName?: string
  coverUrl: string
  source: "Google Books" | "Open Library"
  description?: string
  isbn?: string
  language?: string
  publisher?: string
  publicationYear?: number
  pageCount?: number
  categoryName?: string
  series?: string
}

const normalizeLanguage = (language?: string) => {
  if (!language) return undefined

  const languages: Record<string, string> = {
    uk: "Українська",
    ua: "Українська",
    ru: "Російська",
    en: "Англійська",
    pl: "Польська",
    de: "Німецька",
    fr: "Французька",
  }

  return languages[language.toLowerCase()] || language
}

export const searchBookCovers = async (
  query: string
): Promise<CoverSuggestion[]> => {
  const [googleCovers, openLibraryCovers] = await Promise.all([
    searchGoogleBooksCovers(query),
    searchOpenLibraryCovers(query),
  ])

  return [...googleCovers, ...openLibraryCovers].slice(0, 12)
}

const searchGoogleBooksCovers = async (query: string): Promise<CoverSuggestion[]> => {
  try {
    const GOOGLE_BOOKS_API_KEY = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY
    const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=6&key=${GOOGLE_BOOKS_API_KEY}`
    )

    if (!response.ok) {
      console.warn("Google Books API error:", response.status)
      return []
    }

    const data = await response.json()

    return (data.items || [])
      .map((item: any) => {
        const volume = item.volumeInfo

        return {
          title: volume.title,
          authorName: volume.authors?.join(", "),
          coverUrl: volume.imageLinks?.thumbnail,
          source: "Google Books" as const,
          description: volume.description,
          isbn: volume.industryIdentifiers?.[0]?.identifier,
          language: volume.language,
          publisher: volume.publisher,
          publicationYear: volume.publishedDate
            ? Number(volume.publishedDate.slice(0, 4))
            : undefined,
          pageCount: volume.pageCount,
          categoryName: volume.categories?.[0],
        }
      })
      .filter((book: CoverSuggestion) => book.coverUrl)
  } catch (error) {
    console.warn("Google Books недоступний:", error)
    return []
  }
}

const searchOpenLibraryCovers = async (query: string): Promise<CoverSuggestion[]> => {
  const response = await fetch(
    `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`
  )

  const data = await response.json()

  return (data.docs || [])
    .filter((book: any) => book.cover_i)
    .map((book: any) => ({
      title: book.title,
      authorName: book.author_name?.[0],
      coverUrl: `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`,
      source: "Open Library",
      isbn: book.isbn?.[0],
      language: normalizeLanguage(book.language?.[0]),
      publisher: book.publisher?.[0],
      publicationYear: book.first_publish_year,
      pageCount: book.number_of_pages_median,
    }))
}

export const uploadCover = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append("file", file)

  const response = await api.post("/api/admin/uploads/cover", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })

  return response.data
}