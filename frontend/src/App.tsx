import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import CatalogPage from "./pages/CatalogPage"
import BookDetailsPage from "./pages/BookDetailsPage"
import AuthorPage from "./pages/AuthorPage"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import Navbar from "./components/Navbar"
import CartPage from "./pages/CartPage"
import OrdersPage from "./pages/OrdersPage"
import AdminUsersPage from "./pages/AdminUsersPage"
import AdminBooksPage from "./pages/AdminBooksPage"
import AdminBookFormPage from "./pages/AdminBookFormPage"
import AdminAuthorsPage from "./pages/AdminAuthorsPage"
import AdminCategoriesPage from "./pages/AdminCategoriesPage"
import FavoritesPage from "./pages/FavoritesPage"
import ManagerOrdersPage from "./pages/ManagerOrdersPage"
import RoleProtectedRoute from "./components/RoleProtectedRoute"
import type React from "react"
import AdminLayout from "./components/AdminLayout"
import AdminProfilePage from "./pages/AdminProfilePage"
import CustomerProfilePage from "./pages/CustomerProfilePage"

function withAdminLayout(page: React.ReactNode) {
  return <AdminLayout>{page}</AdminLayout>
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/books" />} />
        <Route path="/books/:id" element={<BookDetailsPage />} />
        <Route path="/authors/:id" element={<AuthorPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/books"
          element={
            (() => {
              const userData = localStorage.getItem("user")
              const user = userData ? JSON.parse(userData) : null
              const isAdminOrManager = user?.roles?.includes("ADMIN") || user?.roles?.includes("MANAGER")

              return isAdminOrManager ? (
                <AdminLayout>
                  <CatalogPage insideAdminLayout />
                </AdminLayout>
              ) : (
                <CatalogPage />
              )
            })()
          }
        />
        
        <Route
          path="/cart"
          element={
            <RoleProtectedRoute allowedRoles={["CUSTOMER"]}>
              <CartPage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <RoleProtectedRoute allowedRoles={["CUSTOMER"]}>
              <OrdersPage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <RoleProtectedRoute allowedRoles={["CUSTOMER"]}>
              <FavoritesPage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <RoleProtectedRoute allowedRoles={["CUSTOMER"]}>
              <CustomerProfilePage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/customer/profile"
          element={
            <RoleProtectedRoute allowedRoles={["CUSTOMER"]}>
              <CustomerProfilePage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/profile"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              <AdminProfilePage />
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN"]}>
              {withAdminLayout(<AdminUsersPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/books"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<AdminBooksPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/books/new"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<AdminBookFormPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/books/edit/:id"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<AdminBookFormPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/authors"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<AdminAuthorsPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<AdminCategoriesPage />)}
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/manager/orders"
          element={
            <RoleProtectedRoute allowedRoles={["ADMIN", "MANAGER"]}>
              {withAdminLayout(<ManagerOrdersPage />)}
            </RoleProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App