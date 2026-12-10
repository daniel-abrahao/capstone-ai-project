export type Category = string

export type BookFormat = 'Paperback' | 'Hard Cover' | 'eBook'

export type BookSection = 'recommended' | 'bestseller' | 'new'

export type BookCoverStyle = {
  bg: string
  fg: string
  subtitle?: string
}

export type Book = {
  id: string
  title: string
  authorId: string
  publisher: string
  categories: string[]
  sidebarCategory: Category
  format: BookFormat
  language: string
  description: string
  price: number
  rating: number
  copiesSold: number
  stock: number
  section: BookSection | null
  publishedAt: string
  cover: BookCoverStyle
  relatedIds: string[]
}

export type Author = {
  id: string
  name: string
  bio: string[]
  photo?: string
}

export type Review = {
  id: string
  bookId: string
  author: string
  text: string
  rating: number
}
