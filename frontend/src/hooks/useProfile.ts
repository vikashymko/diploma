import { useEffect, useState } from "react"
import {
  changePassword,
  getProfile,
  updateProfile,
  type UserProfile,
} from "../api/profile"
import useMessage from "./useMessage"

export default function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null)

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")

  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmNewPassword, setConfirmNewPassword] = useState("")

  const profileMessage = useMessage()
  const passwordMessage = useMessage()
  const errorMessage = useMessage()

  useEffect(() => {
    getProfile()
      .then((data) => {
        setProfile(data)
        setFirstName(data.firstName || "")
        setLastName(data.lastName || "")
        setEmail(data.email || "")
      })
      .catch(() =>
        errorMessage.showMessage(
          "Не вдалося завантажити профіль",
          "error"
        )
      )
  }, [])

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!firstName.trim()) {
      errorMessage.showMessage("Введіть ім'я", "error")
      return
    }

    if (!lastName.trim()) {
      errorMessage.showMessage("Введіть прізвище", "error")
      return
    }

    if (!email.trim()) {
      errorMessage.showMessage("Введіть пошту", "error")
      return
    }

    try {
      const updatedProfile = await updateProfile({
        firstName,
        lastName,
        email,
      })

      setProfile(updatedProfile)

      const userData = localStorage.getItem("user")
      const user = userData ? JSON.parse(userData) : {}

      localStorage.setItem(
        "user",
        JSON.stringify({
          ...user,
          firstName: updatedProfile.firstName,
          lastName: updatedProfile.lastName,
          email: updatedProfile.email,
        })
      )

      profileMessage.showMessage("Особисті дані збережено", "success")
    } catch {
      errorMessage.showMessage(
        "Не вдалося зберегти особисті дані",
        "error"
      )
    }
  }

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!currentPassword) {
      errorMessage.showMessage("Введіть поточний пароль", "error")
      return
    }

    if (newPassword.length < 6) {
      errorMessage.showMessage(
        "Новий пароль має містити мінімум 6 символів",
        "error"
      )
      return
    }

    if (newPassword !== confirmNewPassword) {
      errorMessage.showMessage("Нові паролі не збігаються", "error")
      return
    }

    try {
      await changePassword({
        currentPassword,
        newPassword,
        confirmNewPassword,
      })

      setCurrentPassword("")
      setNewPassword("")
      setConfirmNewPassword("")

      passwordMessage.showMessage("Пароль успішно змінено", "success")
    } catch {
      errorMessage.showMessage(
        "Не вдалося змінити пароль. Перевірте поточний пароль.",
        "error"
      )
    }
  }

  return {
    profile,

    firstName,
    setFirstName,

    lastName,
    setLastName,

    email,
    setEmail,

    currentPassword,
    setCurrentPassword,

    newPassword,
    setNewPassword,

    confirmNewPassword,
    setConfirmNewPassword,

    profileMessage: profileMessage.message,
    passwordMessage: passwordMessage.message,
    error: errorMessage.message,

    handleSaveProfile,
    handleChangePassword,
  }
}