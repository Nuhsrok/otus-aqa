import { config } from '../config/config.ts'
import type { ApiError, Book, BookCollection, Isbn } from '../types/bookstore.ts'

type UserBookRequest = { userId: string; token: string | null }

export const bookService = {
  async getAllBooks() {
    const response = await fetch(`${config.baseUrl}/BookStore/v1/Books`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    const data: BookCollection<Book> | ApiError = await response.json()
    return { status: response.status, data }
  },

  async addBookToUser({ userId, isbns, token }: UserBookRequest & { isbns: Isbn[] }) {
    const response = await fetch(`${config.baseUrl}/BookStore/v1/Books`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ userId, collectionOfIsbns: isbns })
    })
    const data: BookCollection<Isbn> | ApiError = await response.json()
    return { status: response.status, data }
  },

  async updateBookForUser({ userId, isbn, newIsbn, token }: UserBookRequest & Isbn & { newIsbn: string }) {
    const response = await fetch(`${config.baseUrl}/BookStore/v1/Books/${isbn}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ userId, isbn: newIsbn })
    })
    const data: BookCollection<Book> | ApiError = await response.json()
    return { status: response.status, data }
  },

  async getBookInfo({ isbn }: Isbn) {
    const response = await fetch(`${config.baseUrl}/BookStore/v1/Book?ISBN=${isbn}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    })
    const data: Book | ApiError = await response.json()
    return { status: response.status, data }
  },

  async deleteBookFromUser({ userId, isbn, token }: UserBookRequest & Isbn) {
    const response = await fetch(`${config.baseUrl}/BookStore/v1/Book`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ userId, isbn })
    })
    if (response.status === 204) {
      return { status: response.status, data: {} }
    }

    const data: Record<string, never> | ApiError = await response.json()
    return { status: response.status, data }
  }
}
