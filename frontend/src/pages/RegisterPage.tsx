import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { register } from "../api/auth"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"
import { getErrorMessage } from "../utils/errorMessage"

export default function RegisterPage() {
  const navigate = useNavigate()

  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { message, messageType, showMessage } = useMessage()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      await register(firstName, lastName, email, password)

      navigate("/login")
    } catch (err) {
      showMessage(getErrorMessage(err), "error")
    }
  }

  return (
    <div className="auth-page">
      <form
        className="auth-card"
        onSubmit={handleSubmit}
        autoComplete="off"
      >
        <h1>Реєстрація</h1>

        <Message text={message} type={messageType} />

        <input
          type="text"
          placeholder="Імʼя"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
          autoComplete="off"
        />

        <input
          type="text"
          placeholder="Прізвище"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
          autoComplete="off"
        />

        <input
          type="email"
          placeholder="Пошта"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="new-email"
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoComplete="new-password"
        />

        <button
          type="submit"
          className="auth-submit-button"
        >
          Зареєструватися
        </button>

        <p>
          Уже є акаунт?{" "}
          <Link to="/login">
            Увійти
          </Link>
        </p>
      </form>
    </div>
  )
}