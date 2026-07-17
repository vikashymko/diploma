import useAdminAuthors from "../hooks/useAdminAuthors"
import SimilarAuthorsWarning from "../components/admin/authors/SimilarAuthorsWarning"
import AuthorForm from "../components/admin/authors/AuthorForm"
import AuthorsList from "../components/admin/authors/AuthorsList"
import Message from "../components/Message"

export default function AdminAuthorsPage() {
  const {
    allAuthors,
    filteredAuthors,
    similarAuthors,

    editingAuthorId,

    name,
    setName,

    bio,
    setBio,

    photoUrl,
    setPhotoUrl,

    message,
    messageType,

    photoSuggestions,
    photoLoading,

    authorSearch,
    setAuthorSearch,

    clearForm,

    handleSearchPhotos,
    handleEditAuthor,
    handleDeleteAuthor,
    handleUseExistingAuthor,
    handleUploadPhoto,
    handleSubmit,
  } = useAdminAuthors()

  return (
    <div className="page">
      <h1>{editingAuthorId ? "Редагувати автора" : "Додати автора"}</h1>

      <Message text={message} type={messageType} />

      <SimilarAuthorsWarning
        similarAuthors={similarAuthors}
        onUseExistingAuthor={handleUseExistingAuthor}
      />

      <AuthorForm
        editingAuthorId={editingAuthorId}
        name={name}
        setName={setName}
        bio={bio}
        setBio={setBio}
        photoUrl={photoUrl}
        setPhotoUrl={setPhotoUrl}
        photoSuggestions={photoSuggestions}
        photoLoading={photoLoading}
        onSearchPhotos={handleSearchPhotos}
        onUploadPhoto={handleUploadPhoto}
        onSubmit={handleSubmit}
        onClear={clearForm}
      />

      <AuthorsList
        allAuthors={allAuthors}
        filteredAuthors={filteredAuthors}
        authorSearch={authorSearch}
        setAuthorSearch={setAuthorSearch}
        onEditAuthor={handleEditAuthor}
        onDeleteAuthor={handleDeleteAuthor}
      />
    </div>
  )
}