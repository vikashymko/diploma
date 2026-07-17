export interface CartBook {
  id: number
  title: string
  price: number
  coverImageUrl?: string
  stockQuantity?: number
  authorName?: string
  categoryName?: string
}

/*export interface CartItem {
  id: number
  quantity: number
  book: CartBook
}*/

export interface Cart {
  id: number
  items: CartItem[]
}

export type CartItem = {
  id: number
  quantity: number
  book: {
    id: number
    title: string
    price: number
    coverImageUrl?: string
    stockQuantity?: number
    authorName?: string
    categoryName?: string
  }
}