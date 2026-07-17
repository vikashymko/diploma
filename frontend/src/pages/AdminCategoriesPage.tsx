import CategoryForm from "../components/admin/categories/CategoryForm"
import CategoriesList from "../components/admin/categories/CategoriesList"
import Message from "../components/Message"
import useAdminCategories from "../hooks/useAdminCategories"

export default function AdminCategoriesPage() {
  const {
    editingId,

    name,
    setName,

    icon,
    setIcon,

    search,
    setSearch,

    currentPage,
    setCurrentPage,

    message,
    messageType,

    filteredCategories,
    paginatedCategories,
    totalPages,

    clearForm,
    handleSubmit,
    handleEdit,
    handleDelete,
  } = useAdminCategories()

  return (
    <div className="admin-categories-page">
      <div className="admin-categories-header">
        <div>
          <h1>Категорії</h1>
          {/*<p>
            Керуйте категоріями книг, створюйте нові та редагуйте існуючі.
          </p>*/}
        </div>
      </div>

      <Message text={message} type={messageType} />

      <CategoryForm
        editingId={editingId}
        name={name}
        setName={setName}
        icon={icon}
        setIcon={setIcon}
        onSubmit={handleSubmit}
        onClear={clearForm}
      />

      <CategoriesList
        filteredCategories={filteredCategories}
        paginatedCategories={paginatedCategories}
        search={search}
        setSearch={setSearch}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}