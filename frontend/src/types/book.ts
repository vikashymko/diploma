export interface Author {
  id: number
  name: string
  bio?: string
  photoUrl?: string
}

export interface Category {
  id: number
  name: string
  icon?: string
}

export interface Book {
  id: number
  title: string
  isbn: string
  price: number
  stockQuantity: number
  language: string
  publisher?: string
  publicationYear: number
  pageCount?: number
  series?: string
  description: string
  coverImageUrl: string
  coverType?: string
  author: Author | null
  authorName?: string
  categories: Category[]
  rating?: number
}

export interface SimilarBook {
  id: number
  title: string
  price: number
  coverImageUrl: string
  authorName?: string
  rating?: number
  categoryName: string
}