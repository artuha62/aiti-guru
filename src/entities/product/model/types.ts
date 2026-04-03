export interface Product {
  id: number
  title: string
  price: number
  rating: number
  brand: string
  category: string
  thumbnail: string
  sku?: string
}

export interface ProductsResponse {
  products: Product[]
  total: number
}

export interface ProductsParams {
  limit?: number
  skip?: number
  sortBy?: string
  order?: 'asc' | 'desc'
  q?: string
}

export interface NewProduct {
  title: string
  price: number
  brand: string
  sku: string
}
