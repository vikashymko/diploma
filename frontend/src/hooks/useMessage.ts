import { useEffect, useState } from "react"

export type MessageType = "error" | "success"

export default function useMessage() {
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] =
    useState<MessageType>("error")

  const showMessage = (
    text: string,
    type: MessageType = "error"
  ) => {
    setMessage(text)
    setMessageType(type)
  }

  useEffect(() => {
    if (!message) return

    const timeout = setTimeout(() => {
      setMessage("")
    }, 1000)

    return () => clearTimeout(timeout)
  }, [message])

  return {
    message,
    messageType,
    showMessage,
  }
}