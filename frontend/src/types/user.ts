export type ManagerPermission =
  | "BOOK_CREATE"
  | "BOOK_UPDATE"
  | "BOOK_DELETE"
  | "AUTHOR_CREATE"
  | "AUTHOR_UPDATE"
  | "AUTHOR_DELETE"
  | "CATEGORY_CREATE"
  | "CATEGORY_UPDATE"
  | "CATEGORY_DELETE"

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  roles: string[]
  permissions: ManagerPermission[]
}