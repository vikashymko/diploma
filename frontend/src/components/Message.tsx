type MessageProps = {
  text: string
  type?: "error" | "success"
}

export default function Message({
  text,
  type = "error",
}: MessageProps) {
  if (!text) return null

  return (
    <p className={`form-message ${type}`}>
      {text}
    </p>
  )
}