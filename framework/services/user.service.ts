import { config } from '../config/config.ts'
import type { ApiError, CreatedUser, Credentials, TokenResult, UserProfile } from '../types/bookstore.ts'

type UserRequest = { UUID: string; token: string | null }

export const userService = {
  async createUser({ userName, password }: Credentials) {
    const response = await fetch(`${config.baseUrl}/Account/v1/User`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userName, password })
    })
    const data: CreatedUser | ApiError = await response.json()
    return { status: response.status, data }
  },

  async getUserAuthStatus({ userName, password }: Credentials) {
    const response = await fetch(`${config.baseUrl}/Account/v1/Authorized`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userName, password })
    })
    const data: boolean | ApiError = await response.json()
    return { status: response.status, data }
  },

  async generateToken({ userName, password }: Credentials) {
    const response = await fetch(`${config.baseUrl}/Account/v1/GenerateToken`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userName, password })
    })
    const data: TokenResult | ApiError = await response.json()
    return { status: response.status, data }
  },

  async getUser({ UUID, token }: UserRequest) {
    const response = await fetch(`${config.baseUrl}/Account/v1/User/${UUID}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    })
    const data: UserProfile | ApiError = await response.json()
    return { status: response.status, data }
  },

  async deleteUser({ UUID, token }: UserRequest) {
    const response = await fetch(`${config.baseUrl}/Account/v1/User/${UUID}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      }
    })

    if (response.status === 204) {
      return { status: response.status }
    }
    const data: ApiError = await response.json()
    return { status: response.status, data }
  }
}
