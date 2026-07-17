type BookStarsProps = {
  value: number
}

export default function BookStars({ value }: BookStarsProps) {
  const roundedRating = Math.round(value)

  return (
    <>
      {"★★★★★".split("").map((_, index) => (
        <span
          key={index}
          className={index < roundedRating ? "star-filled" : "star-empty"}
        >
          ★
        </span>
      ))}
    </>
  )
}