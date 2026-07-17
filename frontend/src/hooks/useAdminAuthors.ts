import { useEffect, useMemo, useState } from "react"
import { getAuthors } from "../api/authors"
import {
  createAuthor,
  deleteAuthor,
  updateAuthor,
} from "../api/authorsAdmin"
import {
  searchAuthorPhotos,
  uploadAuthorPhoto,
} from "../api/authorPhotos"
import type { AuthorPhotoSuggestion } from "../api/authorPhotos"
import type { Author } from "../types/book"
import { getErrorMsg } from "../utils/errorMessage"
import { normalizeText } from "../utils/searchUtils"
import useMessage from "./useMessage"

export default function useAdminAuthors() {
  const [allAuthors, setAllAuthors] = useState<Author[]>([])
  const [editingAuthorId, setEditingAuthorId] = useState<number | null>(null)

  const [name, setName] = useState("")
  const [bio, setBio] = useState("")
  const [photoUrl, setPhotoUrl] = useState("")

  const [photoSuggestions, setPhotoSuggestions] = useState<AuthorPhotoSuggestion[]>([])
  const [photoLoading, setPhotoLoading] = useState(false)
  const [authorSearch, setAuthorSearch] = useState("")

  const { message, messageType, showMessage } = useMessage()

  const loadAuthors = async () => {
    try {
      const authors = await getAuthors()
      setAllAuthors(authors)
    } catch {
      showMessage("Не вдалося завантажити авторів", "error")
    }
  }

  useEffect(() => {
    loadAuthors()
  }, [])

  const normalizeAuthorName = (value: string) => {
    return value
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, "")
      .split(/\s+/)
      .filter(Boolean)
      .sort()
      .join(" ")
  }

  const similarAuthors = useMemo(() => {
    const normalizedCurrentName = normalizeAuthorName(name)

    if (!normalizedCurrentName) return []

    return allAuthors.filter((author) => {
      if (editingAuthorId && author.id === editingAuthorId) return false

      const normalizedExistingName = normalizeAuthorName(author.name)

      return (
        normalizedExistingName === normalizedCurrentName ||
        normalizedExistingName.includes(normalizedCurrentName) ||
        normalizedCurrentName.includes(normalizedExistingName)
      )
    })
  }, [name, allAuthors, editingAuthorId])

  const filteredAuthors = useMemo(() => {
    return [...allAuthors]
      .filter((author) => {
        if (!authorSearch.trim()) return true

        const normalizedSearch = normalizeText(authorSearch)
        const searchableText = normalizeText(author.name || "")
        const searchWords = normalizedSearch.split(" ").filter(Boolean)

        return searchWords.every((word) =>
          searchableText.includes(word)
        )
      })
      .sort((a, b) =>
        a.name.localeCompare(b.name, "uk", {
          sensitivity: "base",
        })
      )
  }, [allAuthors, authorSearch])

  const clearForm = () => {
    setEditingAuthorId(null)
    setName("")
    setBio("")
    setPhotoUrl("")
    setPhotoSuggestions([])
  }

  const handleSearchPhotos = async () => {
    if (!name.trim()) {
      showMessage("Спочатку введіть ім'я автора", "error")
      return
    }

    try {
      setPhotoLoading(true)

      const photos = await searchAuthorPhotos(name)
      setPhotoSuggestions(photos)

      if (photos.length === 0) {
        showMessage("Фото автора не знайдено", "error")
      }
    } catch {
      showMessage("Не вдалося знайти фото автора", "error")
    } finally {
      setPhotoLoading(false)
    }
  }

  const handleEditAuthor = (author: Author) => {
    setEditingAuthorId(author.id)
    setName(author.name || "")
    setBio(author.bio || "")
    setPhotoUrl(author.photoUrl || "")
    setPhotoSuggestions([])

    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDeleteAuthor = async (authorId: number) => {
    const confirmed = window.confirm("Видалити цього автора?")

    if (!confirmed) return

    try {
      await deleteAuthor(authorId)
      await loadAuthors()

      if (editingAuthorId === authorId) {
        clearForm()
      }

      showMessage("Автора видалено", "success")
    } catch (error) {
      showMessage(
        getErrorMsg(
          error,
          "Не вдалося видалити автора. Можливо, до нього прив'язані книги."
        ),
        "error"
      )
    }
  }

  const handleUseExistingAuthor = (author: Author) => {
    handleEditAuthor(author)

    showMessage(
      "Такий автор уже є. Ви можете відредагувати його.",
      "error"
    )
  }

  const handleUploadPhoto = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0]

    if (!file) return

    try {
      const imageUrl = await uploadAuthorPhoto(file)

      setPhotoUrl(imageUrl)
      showMessage("Фото автора завантажено", "success")
    } catch {
      showMessage("Не вдалося завантажити фото автора", "error")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      showMessage("Введіть ім'я автора", "error")
      return
    }

    if (similarAuthors.length > 0 && !editingAuthorId) {
      showMessage(
        "Такий або дуже схожий автор уже є. Можете вибрати його нижче.",
        "error"
      )
      return
    }

    const data = {
      name,
      bio,
      photoUrl,
    }

    try {
      if (editingAuthorId) {
        await updateAuthor(editingAuthorId, data)
        showMessage("Автора оновлено", "success")
      } else {
        await createAuthor(data)
        showMessage("Автора додано", "success")
      }

      await loadAuthors()
      clearForm()
    } catch (error) {
      showMessage(
        getErrorMsg(error, "Не вдалося зберегти автора"),
        "error"
      )
    }
  }

  return {
    allAuthors,
    filteredAuthors,
    similarAuthors,

    editingAuthorId,

    name,
    setName,

    bio,
    setBio,

    photoUrl,
    setPhotoUrl,

    message,
    messageType,

    photoSuggestions,
    photoLoading,

    authorSearch,
    setAuthorSearch,

    clearForm,

    handleSearchPhotos,
    handleEditAuthor,
    handleDeleteAuthor,
    handleUseExistingAuthor,
    handleUploadPhoto,
    handleSubmit,
  }
}