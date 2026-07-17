import Message from "../components/Message"
import useProfile from "../hooks/useProfile"

export default function ProfilePage() {
  const {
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

    profileMessage,
    passwordMessage,
    error,

    handleSaveProfile,
    handleChangePassword,
  } = useProfile()

  return (
    <div className="profile-card">
      <h1>Профіль</h1>

      <Message text={error} type="error" />

      <form className="profile-form" onSubmit={handleSaveProfile}>
        <h2>Особисті дані</h2>

        <Message
          text={profileMessage}
          type="success"
        />

        <div className="profile-form-grid">
          <label>
            Ім'я *
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </label>

          <label>
            Прізвище *
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </label>

          <label>
            Пошта *
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <button
            type="submit"
            className="profile-save-button"
          >
            Зберегти
          </button>
        </div>
      </form>

      <form
        className="profile-form"
        onSubmit={handleChangePassword}
      >
        <h2>Зміна пароля</h2>

        <Message
          text={passwordMessage}
          type="success"
        />

        <div className="profile-form-grid">
          <label>
            Поточний пароль
            <input
              type="password"
              value={currentPassword}
              onChange={(e) =>
                setCurrentPassword(e.target.value)
              }
            />
          </label>

          <label>
            Новий пароль
            <input
              type="password"
              value={newPassword}
              onChange={(e) =>
                setNewPassword(e.target.value)
              }
            />
          </label>

          <label>
            Підтвердіть новий пароль
            <input
              type="password"
              value={confirmNewPassword}
              onChange={(e) =>
                setConfirmNewPassword(e.target.value)
              }
            />
          </label>

          <button
            type="submit"
            className="profile-save-button"
          >
            Змінити
          </button>
        </div>
      </form>
    </div>
  )
}