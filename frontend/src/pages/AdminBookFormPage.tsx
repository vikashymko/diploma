import { useParams } from "react-router-dom"
import BookCoverPicker from "../components/admin/books/BookCoverPicker"
import BookAuthorSelect from "../components/admin/books/BookAuthorSelect"
import BookCategoryPicker from "../components/admin/books/BookCategoryPicker"
import BookDescriptionField from "../components/admin/books/BookDescriptionField"
import BookMainFields from "../components/admin/books/BookMainFields"
import BookFormActions from "../components/admin/books/BookFormActions"
import Message from "../components/Message"
import useAdminBookForm from "../hooks/useAdminBookForm"

export default function AdminBookFormPage() {
  const { id } = useParams()

  const {
    isEdit,
    DESCRIPTION_MAX_LENGTH,

    authors,
    categories,

    title,
    setTitle,

    authorId,
    setAuthorId,

    authorSearch,
    setAuthorSearch,

    language,
    setLanguage,

    publisher,
    setPublisher,

    publicationYear,
    setPublicationYear,

    coverImageUrl,
    setCoverImageUrl,

    coverType,
    setCoverType,

    pageCount,
    setPageCount,

    selectedCategoryIds,
    setSelectedCategoryIds,

    categorySearch,
    setCategorySearch,

    isbn,
    setIsbn,

    series,
    setSeries,

    description,
    setDescription,

    price,
    setPrice,

    stockQuantity,
    setStockQuantity,

    message,
    messageType,

    coverSuggestions,
    coverSearchLoading,

    applyCoverSuggestion,
    clearForm,
    clearCover,

    handleSearchCovers,
    handleUploadCover,
    handleSubmit,
  } = useAdminBookForm({ id })

  return (
    <div className="admin-book-form-page">
      <h1 className="admin-book-form-title">
        {isEdit ? "Редагувати книгу" : "Додати книгу"}
      </h1>

      <Message text={message} type={messageType} />

      <form
        className="form admin-book-form"
        onSubmit={handleSubmit}
      >
        <input
          placeholder="Назва книги"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <BookAuthorSelect
          authors={authors}
          authorId={authorId}
          setAuthorId={setAuthorId}
          authorSearch={authorSearch}
          setAuthorSearch={setAuthorSearch}
        />

        <BookMainFields
          isbn={isbn}
          setIsbn={setIsbn}
          language={language}
          setLanguage={setLanguage}
          publisher={publisher}
          setPublisher={setPublisher}
          publicationYear={publicationYear}
          setPublicationYear={setPublicationYear}
          coverType={coverType}
          setCoverType={setCoverType}
          series={series}
          setSeries={setSeries}
          pageCount={pageCount}
          setPageCount={setPageCount}
          price={price}
          setPrice={setPrice}
          stockQuantity={stockQuantity}
          setStockQuantity={setStockQuantity}
        />

        <BookCoverPicker
          coverImageUrl={coverImageUrl}
          setCoverImageUrl={setCoverImageUrl}
          coverSuggestions={coverSuggestions}
          coverSearchLoading={coverSearchLoading}
          onSearchCovers={handleSearchCovers}
          onUploadCover={handleUploadCover}
          onClearCover={clearCover}
          onApplyCoverSuggestion={applyCoverSuggestion}
        />

        <BookCategoryPicker
          categories={categories}
          selectedCategoryIds={selectedCategoryIds}
          setSelectedCategoryIds={setSelectedCategoryIds}
          categorySearch={categorySearch}
          setCategorySearch={setCategorySearch}
        />

        <BookDescriptionField
          description={description}
          setDescription={setDescription}
          maxLength={DESCRIPTION_MAX_LENGTH}
        />

        <BookFormActions
          isEdit={isEdit}
          onClear={clearForm}
        />
      </form>
    </div>
  )
}