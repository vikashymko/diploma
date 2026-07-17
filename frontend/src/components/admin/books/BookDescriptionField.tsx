type BookDescriptionFieldProps = {
  description: string
  setDescription: (value: string) => void
  maxLength: number
}

export default function BookDescriptionField({
  description,
  setDescription,
  maxLength,
}: BookDescriptionFieldProps) {
  return (
    <>
      <small className="book-description-counter">
        {description.length}/{maxLength} символів
      </small>

      <textarea
        placeholder="Опис"
        value={description}
        maxLength={maxLength}
        onChange={(e) => setDescription(e.target.value)}
        className="book-description-textarea"
      />
    </>
  )
}