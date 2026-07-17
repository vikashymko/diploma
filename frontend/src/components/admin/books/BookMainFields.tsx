type BookMainFieldsProps = {
  language: string
  setLanguage: (value: string) => void

  publisher: string
  setPublisher: (value: string) => void

  publicationYear: string
  setPublicationYear: (value: string) => void

  coverType: string
  setCoverType: (value: string) => void

  pageCount: string
  setPageCount: (value: string) => void

  isbn: string
  setIsbn: (value: string) => void

  series: string
  setSeries: (value: string) => void

  price: string
  setPrice: (value: string) => void

  stockQuantity: string
  setStockQuantity: (value: string) => void
}

export default function BookMainFields({
  language,
  setLanguage,
  publisher,
  setPublisher,
  publicationYear,
  setPublicationYear,
  coverType,
  setCoverType,
  pageCount,
  setPageCount,
  isbn,
  setIsbn,
  series,
  setSeries,
  price,
  setPrice,
  stockQuantity,
  setStockQuantity,
}: BookMainFieldsProps) {
  return (
    <>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9-]*"
        placeholder="ISBN"
        value={isbn}
        onChange={(e) => {
          const value = e.target.value

          if (/^[0-9-]*$/.test(value)) {
            setIsbn(value)
          }
        }}
      />

      <input
        placeholder="Мова"
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
      />

      <input
        placeholder="Видавництво"
        value={publisher}
        onChange={(e) => setPublisher(e.target.value)}
      />

      <input
        type="number"
        min={0}
        placeholder="Рік видання"
        value={publicationYear}
        onChange={(e) => setPublicationYear(e.target.value)}
      />

      <select
        value={coverType}
        onChange={(e) => setCoverType(e.target.value)}
      >
        <option value="">Оберіть тип обкладинки</option>
        <option value="Тверда">Тверда</option>
        <option value="М'яка">М'яка</option>
      </select>

      <input
        placeholder="Серія"
        value={series}
        onChange={(e) => setSeries(e.target.value)}
      />
      
      <input
        type="number"
        min={0}
        placeholder="Кількість сторінок"
        value={pageCount}
        onChange={(e) => setPageCount(e.target.value)}
      />

      <input
        type="number"
        min={0}
        placeholder="Ціна"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="number"
        min={0}
        placeholder="Кількість на складі"
        value={stockQuantity}
        onChange={(e) => setStockQuantity(e.target.value)}
      />
    </>
  )
}