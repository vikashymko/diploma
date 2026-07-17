import Modal from "../../ui/Modal"

type ManagerFormModalProps = {
  editingManagerId: number | null

  firstName: string
  setFirstName: React.Dispatch<React.SetStateAction<string>>

  lastName: string
  setLastName: React.Dispatch<React.SetStateAction<string>>

  email: string
  setEmail: React.Dispatch<React.SetStateAction<string>>

  password: string
  setPassword: React.Dispatch<React.SetStateAction<string>>

  onSubmit: (e: React.FormEvent) => Promise<void>
  onClose: () => void
}

export default function ManagerFormModal({
  editingManagerId,

  firstName,
  setFirstName,

  lastName,
  setLastName,

  email,
  setEmail,

  password,
  setPassword,

  onSubmit,
  onClose,
}: ManagerFormModalProps) {
  return (
    <Modal
      title={editingManagerId ? "Редагувати менеджера" : "Додати менеджера"}
      onClose={onClose}
      width="min(460px, 95vw)"
    >
      <form onSubmit={onSubmit} className="manager-modal-form">
        <input
          placeholder="Ім'я"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        <input
          placeholder="Прізвище"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Пошта"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder={
            editingManagerId
              ? "Новий пароль, якщо потрібно змінити"
              : "Пароль"
          }
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="manager-modal-buttons">
          <button type="submit">
            {editingManagerId ? "Зберегти зміни" : "Зберегти"}
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={onClose}
          >
            Скасувати
          </button>
        </div>
      </form>
    </Modal>
  )
}