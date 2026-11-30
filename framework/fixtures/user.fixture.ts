import { faker } from '@faker-js/faker'
import type { Credentials } from '../types/bookstore.ts'

export const userData = (): Credentials => {
  return {
    userName: faker.internet.username() + `${Date.now()}`,
    password: `${faker.internet.password({ length: 4 })}!1Aa`
  }
}
