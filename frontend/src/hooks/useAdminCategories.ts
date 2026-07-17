import { useEffect, useMemo, useState } from "react"
import { getCategories } from "../api/categories"
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "../api/categoriesAdmin"
import type { Category } from "../types/book"
import { getErrorMsg } from "../utils/errorMessage"
import { normalizeText } from "../utils/searchUtils"
import useMessage from "./useMessage"

export const categoriesPerPage = 12

export const categoryIcons = [
  "📖",
  "💕",
  "🔫",
  "✒️",
  "🕵️",
  "🏰",
  "🚀",
  "🎭",
  "🙂",
  "⏳",
  "🎓",
  "📚",
  "🧙",
  "🧠",
  "🧸",
]

export default function useAdminCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [editingId, setEditingId] = useState<number | null>(null)
  const [name, setName] = useState("")
  const [icon, setIcon] = useState("")
  const [search, setSearch] = useState("")
  const [currentPage, setCurrentPage] = useState(1)

  const { message, messageType, showMessage } = useMessage()

  const loadCategories = () => {
    getCategories()
      .then(setCategories)
      .catch(() =>
        showMessage("Не вдалося завантажити категорії", "error")
      )
  }

  useEffect(() => {
    loadCategories()
  }, [])

  useEffect(() => {
    setCurrentPage(1)
  }, [search])

  const filteredCategories = useMemo(() => {
    const normalizedSearch = normalizeText(search)

    return [...categories]
      .filter((category) => {
        if (!normalizedSearch) return true

        const normalizedName = normalizeText(category.name)
        const searchWords = normalizedSearch.split(" ").filter(Boolean)

        return searchWords.every((word) =>
          normalizedName.includes(word)
        )
      })
      .sort((a, b) =>
        a.name.localeCompare(b.name, "uk", {
          sensitivity: "base",
        })
      )
  }, [categories, search])

  const totalPages =
    Math.ceil(filteredCategories.length / categoriesPerPage) || 1

  const paginatedCategories = filteredCategories.slice(
    (currentPage - 1) * categoriesPerPage,
    currentPage * categoriesPerPage
  )

  const clearForm = () => {
    setEditingId(null)
    setName("")
    setIcon("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      showMessage("Введіть назву категорії", "error")
      return
    }

    try {
      const data = {
        name: name.trim(),
        icon: icon || null,
      }

      if (editingId) {
        await updateCategory(editingId, data)
        showMessage("Категорію оновлено", "success")
      } else {
        await createCategory(data)
        showMessage("Категорію додано", "success")
      }

      clearForm()
      loadCategories()
    } catch (error) {
      showMessage(
        getErrorMsg(error, "Не вдалося зберегти категорію"),
        "error"
      )
    }
  }

  const handleEdit = (category: Category) => {
    setEditingId(category.id)
    setName(category.name || "")
    setIcon(category.icon || "")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleDelete = async (id: number) => {
    if (!confirm("Видалити категорію?")) return

    try {
      await deleteCategory(id)
      loadCategories()
      showMessage("Категорію видалено", "success")
    } catch (error) {
      showMessage(
        getErrorMsg(error, "Не вдалося видалити категорію"),
        "error"
      )
    }
  }

  return {
    editingId,
    name,
    setName,
    icon,
    setIcon,
    search,
    setSearch,
    currentPage,
    setCurrentPage,

    message,
    messageType,

    filteredCategories,
    paginatedCategories,
    totalPages,
    clearForm,
    handleSubmit,
    handleEdit,
    handleDelete,
  }
}