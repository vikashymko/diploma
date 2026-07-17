import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getBookById } from "../api/books"
import { getAuthors } from "../api/authors"
import { getCategories } from "../api/categories"
import { createBook, updateBook } from "../api/booksAdmin"
import { searchBookCovers, uploadCover } from "../api/bookCovers"
import type { CoverSuggestion } from "../api/bookCovers"
import type { Author, Category } from "../types/book"
import { getErrorMsg } from "../utils/errorMessage"
import useMessage from "./useMessage"

type UseAdminBookFormProps = {
  id?: string
}

export default function useAdminBookForm({
  id,
}: UseAdminBookFormProps) {
  const navigate = useNavigate()

  const isEdit = Boolean(id)

  const DESCRIPTION_MAX_LENGTH = 3000

  const [authors, setAuthors] = useState<Author[]>([])
  const [categories, setCategories] = useState<Category[]>([])

  const [title, setTitle] = useState("")
  const [authorId, setAuthorId] = useState("")
  const [authorSearch, setAuthorSearch] = useState("")

  const [language, setLanguage] = useState("")
  const [publisher, setPublisher] = useState("")
  const [publicationYear, setPublicationYear] = useState("")

  const [coverImageUrl, setCoverImageUrl] = useState("")
  const [coverType, setCoverType] = useState("")

  const [pageCount, setPageCount] = useState("")

  const [selectedCategoryIds, setSelectedCategoryIds] = useState<number[]>([])
  const [categorySearch, setCategorySearch] = useState("")

  const [isbn, setIsbn] = useState("")
  const [series, setSeries] = useState("")
  const [description, setDescription] = useState("")

  const [price, setPrice] = useState("")
  const [stockQuantity, setStockQuantity] = useState("")

  const [coverSuggestions, setCoverSuggestions] = useState<
    CoverSuggestion[]
  >([])

  const [coverSearchLoading, setCoverSearchLoading] = useState(false)

  const {
    message,
    messageType,
    showMessage,
  } = useMessage()

  useEffect(() => {
    getAuthors()
      .then(setAuthors)
      .catch(console.error)

    getCategories()
      .then(setCategories)
      .catch(console.error)

    if (!id) return

    getBookById(id)
      .then((book) => {
        setTitle(book.title || "")
        setAuthorId(book.author?.id ? String(book.author.id) : "")
        setLanguage(book.language || "")
        setPublisher(book.publisher || "")
        setPublicationYear(String(book.publicationYear || ""))
        setCoverImageUrl(book.coverImageUrl || "")
        setCoverType(book.coverType || "")
        setPageCount(String(book.pageCount || ""))

        setSelectedCategoryIds(
          book.categories?.map((category) => category.id) || []
        )

        setIsbn(book.isbn || "")
        setSeries(book.series || "")
        setDescription(book.description || "")

        setPrice(String(book.price || ""))
        setStockQuantity(String(book.stockQuantity || ""))
      })
      .catch(() =>
        showMessage(
          "Не вдалося завантажити книгу",
          "error"
        )
      )
  }, [id])

  const findAuthorIdByName = (authorName?: string) => {
    if (!authorName) return ""

    const normalizedName = authorName.trim().toLowerCase()

    return authors.find(
      (author) =>
        author.name.trim().toLowerCase() === normalizedName
    )?.id
  }

  const applyCoverSuggestion = (cover: CoverSuggestion) => {
    setCoverImageUrl(cover.coverUrl)

    if (cover.title) setTitle(cover.title)
    if (cover.isbn) setIsbn(cover.isbn)
    if (cover.language) setLanguage(cover.language)
    if (cover.publisher) setPublisher(cover.publisher)

    if (cover.publicationYear) {
      setPublicationYear(String(cover.publicationYear))
    }

    if (cover.pageCount) {
      setPageCount(String(cover.pageCount))
    }

    if (cover.series) {
      setSeries(cover.series)
    }

    if (cover.description) {
      if (cover.description.length > DESCRIPTION_MAX_LENGTH) {
        setDescription(
          cover.description.slice(0, DESCRIPTION_MAX_LENGTH)
        )

        showMessage(
          `Опис з інтернету був занадто довгий, тому його скорочено до ${DESCRIPTION_MAX_LENGTH} символів`,
          "error"
        )
      } else {
        setDescription(cover.description)
      }
    }

    const matchedAuthorId = findAuthorIdByName(
      cover.authorName
    )

    if (matchedAuthorId) {
      setAuthorId(String(matchedAuthorId))
    }
  }

  const clearForm = () => {
    setTitle("")
    setAuthorId("")
    setAuthorSearch("")

    setLanguage("")
    setPublisher("")
    setPublicationYear("")

    setCoverImageUrl("")
    setCoverType("")

    setPageCount("")

    setSelectedCategoryIds([])
    setCategorySearch("")

    setIsbn("")
    setSeries("")
    setDescription("")

    setPrice("")
    setStockQuantity("")

    setCoverSuggestions([])
  }

  const clearCover = () => {
    setCoverImageUrl("")
    setCoverSuggestions([])
  }

  const handleSearchCovers = async () => {
    const selectedAuthor = authors.find(
      (author) => String(author.id) === authorId
    )

    const query = selectedAuthor
      ? `${title.trim()} ${selectedAuthor.name}`
      : title.trim()

    if (!query) {
      showMessage(
        "Спочатку введіть назву книги",
        "error"
      )

      return
    }

    try {
      setCoverSearchLoading(true)

      const covers = await searchBookCovers(query)

      setCoverSuggestions(covers)
    } catch {
      showMessage(
        "Не вдалося знайти обкладинки",
        "error"
      )
    } finally {
      setCoverSearchLoading(false)
    }
  }

  const handleUploadCover = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]

    if (!file) return

    try {
      const imageUrl = await uploadCover(file)

      setCoverImageUrl(imageUrl)

      showMessage(
        "Обкладинку завантажено",
        "success"
      )
    } catch {
      showMessage(
        "Не вдалося завантажити обкладинку",
        "error"
      )
    }
  }

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault()

    if (
      Number(publicationYear) < 0 ||
      Number(pageCount) < 0 ||
      Number(price) < 0 ||
      Number(stockQuantity) < 0
    ) {
      showMessage(
        "Числові значення не можуть бути від’ємними",
        "error"
      )

      return
    }

    if (description.length > DESCRIPTION_MAX_LENGTH) {
      showMessage(
        `Опис книги не може бути більшим за ${DESCRIPTION_MAX_LENGTH} символів`,
        "error"
      )

      return
    }

    const data = {
      title,

      author: authorId
        ? { id: Number(authorId) }
        : null,

      language,
      publisher,

      publicationYear: publicationYear
        ? Number(publicationYear)
        : null,

      coverImageUrl,
      coverType,

      pageCount: pageCount
        ? Number(pageCount)
        : null,

      categories: selectedCategoryIds.map(
        (categoryId) => ({
          id: categoryId,
        })
      ),

      isbn,
      series,
      description,

      price: Number(price),
      stockQuantity: Number(stockQuantity),
    }

    try {
      if (isEdit && id) {
        await updateBook(Number(id), data)

        showMessage(
          "Книгу оновлено",
          "success"
        )
      } else {
        await createBook(data)

        showMessage(
          "Книгу створено",
          "success"
        )
      }

      navigate("/admin/books")
    } catch (error) {
      showMessage(
        getErrorMsg(
          error,
          "Не вдалося зберегти книгу"
        ),
        "error"
      )
    }
  }

  return {
    isEdit,
    DESCRIPTION_MAX_LENGTH,

    authors,
    categories,

    title,
    setTitle,

    authorId,
    setAuthorId,

    authorSearch,
    setAuthorSearch,

    language,
    setLanguage,

    publisher,
    setPublisher,

    publicationYear,
    setPublicationYear,

    coverImageUrl,
    setCoverImageUrl,

    coverType,
    setCoverType,

    pageCount,
    setPageCount,

    selectedCategoryIds,
    setSelectedCategoryIds,

    categorySearch,
    setCategorySearch,

    isbn,
    setIsbn,

    series,
    setSeries,

    description,
    setDescription,

    price,
    setPrice,

    stockQuantity,
    setStockQuantity,

    message,
    messageType,

    coverSuggestions,
    coverSearchLoading,

    applyCoverSuggestion,
    clearForm,
    clearCover,

    handleSearchCovers,
    handleUploadCover,
    handleSubmit,
  }
}