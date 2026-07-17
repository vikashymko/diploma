import { useState } from "react"
import { Link } from "react-router-dom"
import { login } from "../api/auth"
import Message from "../components/Message"
import useMessage from "../hooks/useMessage"
import { getErrorMessage } from "../utils/errorMessage"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const { message, messageType, showMessage } = useMessage()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const data = await login(email, password)

      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data))

      window.location.href = "/books"
    } catch (err) {
      showMessage(getErrorMessage(err), "error")
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Вхід</h1>

        <Message text={message} type={messageType} />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" className="auth-submit-button">
          Увійти
        </button>

        <p>
          Немає акаунта? <Link to="/register">Зареєструватися</Link>
        </p>
      </form>
    </div>
  )
}