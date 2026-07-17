import { useEffect, useState } from "react"
import type { ManagerPermission, User } from "../types/user"
import {
  getManagers,
  updateManagerPermissions,
  createManager,
  updateManager,
  deleteManager,
} from "../api/admin"
import ManagerFormModal from "../components/admin/users/ManagerFormModal"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"

const permissionLabels: Record<ManagerPermission, string> = {
  BOOK_CREATE: "Додавати книги",
  BOOK_UPDATE: "Редагувати книги",
  BOOK_DELETE: "Видаляти книги",

  AUTHOR_CREATE: "Додавати авторів",
  AUTHOR_UPDATE: "Редагувати авторів",
  AUTHOR_DELETE: "Видаляти авторів",

  CATEGORY_CREATE: "Додавати категорії",
  CATEGORY_UPDATE: "Редагувати категорії",
  CATEGORY_DELETE: "Видаляти категорії",
}

const permissions: ManagerPermission[] = [
  "BOOK_CREATE",
  "AUTHOR_CREATE",
  "CATEGORY_CREATE",

  "BOOK_UPDATE",
  "AUTHOR_UPDATE",
  "CATEGORY_UPDATE",

  "BOOK_DELETE",
  "AUTHOR_DELETE",
  "CATEGORY_DELETE",
]

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [managerFirstName, setManagerFirstName] = useState("")
  const [managerLastName, setManagerLastName] = useState("")
  const [managerEmail, setManagerEmail] = useState("")
  const [managerPassword, setManagerPassword] = useState("")
  const [editingManagerId, setEditingManagerId] = useState<number | null>(null)

  const { message, messageType, showMessage } = useMessage()

  const loadUsers = () => {
    getManagers()
      .then(setUsers)
      .catch(() =>
        showMessage("Не вдалося завантажити менеджерів", "error")
      )
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const togglePermission = async (
    user: User,
    permission: ManagerPermission
  ) => {
    const currentPermissions = user.permissions || []

    const updatedPermissions = currentPermissions.includes(permission)
      ? currentPermissions.filter((item) => item !== permission)
      : [...currentPermissions, permission]

    try {
      await updateManagerPermissions(user.id, updatedPermissions)
      loadUsers()
      showMessage("Обов'язки менеджера оновлено", "success")
    } catch {
      showMessage("Не вдалося змінити обов'язки менеджера", "error")
    }
  }

  const clearManagerForm = () => {
    setManagerFirstName("")
    setManagerLastName("")
    setManagerEmail("")
    setManagerPassword("")
    setEditingManagerId(null)
  }

  const closeCreateManagerModal = () => {
    clearManagerForm()
    setIsCreateModalOpen(false)
  }

  const handleEditManager = (user: User) => {
    setEditingManagerId(user.id)
    setManagerFirstName(user.firstName || "")
    setManagerLastName(user.lastName || "")
    setManagerEmail(user.email || "")
    setManagerPassword("")
    setIsCreateModalOpen(true)
  }

  const handleCreateManager = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!managerFirstName.trim()) {
      showMessage("Введіть ім'я менеджера", "error")
      return
    }

    if (!managerLastName.trim()) {
      showMessage("Введіть прізвище менеджера", "error")
      return
    }

    if (!managerEmail.trim()) {
      showMessage("Введіть пошту менеджера", "error")
      return
    }

    if (!editingManagerId && !managerPassword.trim()) {
      showMessage("Введіть пароль менеджера", "error")
      return
    }

    try {
      if (editingManagerId) {
        await updateManager(editingManagerId, {
          firstName: managerFirstName.trim(),
          lastName: managerLastName.trim(),
          email: managerEmail.trim(),
          password: managerPassword,
        })

        showMessage("Менеджера оновлено", "success")
      } else {
        await createManager({
          firstName: managerFirstName.trim(),
          lastName: managerLastName.trim(),
          email: managerEmail.trim(),
          password: managerPassword,
        })

        showMessage("Менеджера створено", "success")
      }

      closeCreateManagerModal()
      loadUsers()
    } catch {
      showMessage(
        editingManagerId
          ? "Не вдалося оновити менеджера"
          : "Не вдалося створити менеджера",
        "error"
      )
    }
  }

  const handleDeleteManager = async (id: number) => {
    if (!confirm("Видалити менеджера?")) return

    try {
      await deleteManager(id)
      loadUsers()
      showMessage("Менеджера видалено", "success")
    } catch {
      showMessage("Не вдалося видалити менеджера", "error")
    }
  }

  return (
    <div className="admin-managers-page">
      <div className="admin-managers-header">
        <div>
          <h1>Панель управління менеджерами</h1>
          {/*<p>
            Делегуйте менеджерам обов'язки з керування книгами, авторами та
            категоріями.
          </p>*/}
        </div>

        <button type="button" onClick={() => setIsCreateModalOpen(true)}>
          + Додати менеджера
        </button>
      </div>

      <Message text={message} type={messageType} />

      <div className="admin-managers-table-card">
        <table className="admin-managers-table">
          <thead>
            <tr>
              <th>Менеджер</th>
              <th>Email</th>
              <th>Обов'язки</th>
              <th>Дії</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  {`${user.firstName || ""} ${user.lastName || ""}`.trim() ||
                    "—"}
                </td>

                <td>{user.email}</td>

                <td>
                  <div className="manager-permissions-grid">
                    {permissions.map((permission) => (
                      <label
                        key={permission}
                        className="manager-permission-item"
                      >
                        <input
                          type="checkbox"
                          checked={(user.permissions || []).includes(permission)}
                          onChange={() => togglePermission(user, permission)}
                        />

                        <span>{permissionLabels[permission]}</span>
                      </label>
                    ))}
                  </div>
                </td>

                <td>
                  <div className="admin-category-buttons">
                    <button
                      type="button"
                      className="edit-button"
                      onClick={() => handleEditManager(user)}
                    >
                      ✎ Редагувати
                    </button>

                    <button
                      type="button"
                      className="delete-button"
                      onClick={() => handleDeleteManager(user.id)}
                    >
                      🗑 Видалити
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan={4} className="empty-managers">
                  Менеджерів поки немає
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isCreateModalOpen && (
        <ManagerFormModal
          editingManagerId={editingManagerId}
          firstName={managerFirstName}
          setFirstName={setManagerFirstName}
          lastName={managerLastName}
          setLastName={setManagerLastName}
          email={managerEmail}
          setEmail={setManagerEmail}
          password={managerPassword}
          setPassword={setManagerPassword}
          onSubmit={handleCreateManager}
          onClose={closeCreateManagerModal}
        />
      )}
    </div>
  )
}