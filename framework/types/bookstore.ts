export interface Credentials {
  userName: string
  password: string
}

export interface Isbn {
  isbn: string
}

export interface Book extends Isbn {
  title: string
  subTitle: string
  author: string
  publish_date: string
  publisher: string
  pages: number
  description: string
  website: string
}

export interface BookCollection<T extends Isbn> {
  books: T[]
}

export interface CreatedUser extends BookCollection<Book> {
  userID: string
  username: string
}

export interface UserProfile extends BookCollection<Book> {
  userId: string
  username: string
}

export interface TokenResult {
  token: string | null
  expires: string | null
  status: string
  result: string
}

export interface ApiError {
  code: string
  message: string
}

export interface ApiResponse<T> {
  status: number
  data: T | ApiError
}

function isApiError(data: unknown): data is ApiError {
  return (
    typeof data === 'object' &&
    data !== null &&
    'code' in data &&
    typeof data.code === 'string' &&
    'message' in data &&
    typeof data.message === 'string'
  )
}

export function getSuccessData<T>({ status, data }: ApiResponse<T>): T {
  if (isApiError(data)) {
    throw new Error(`DemoQA answered HTTP ${status}: ${data.code} ${data.message}`)
  }
  return data
}
