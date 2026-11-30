const scores = {
  Anna: 10,
  Olga: 1,
  Ivan: 5
}

/** Подсчитывает общую сумму баллов успеваемости. */
function getScore(scores: Record<string, number>): number {
  let totalScore = 0
  for (const name in scores) {
    totalScore += scores[name]
  }
  return totalScore
}

console.log(getScore(scores))

export const nameIsValid = (name: unknown): boolean =>
  typeof name === 'string' && name.length >= 2 && /^[a-z]+$/.test(name)

export const fullTrim = (text?: string | null): string => (text ?? '').replace(/\s+/g, '')

type OrderItem = { quantity: number; name?: string; price: number }

export const getTotal = (items: OrderItem[] = [], discount: unknown = 0): number => {
  if (typeof discount !== 'number') {
    throw new Error('Скидка должна быть числом')
  }
  if (discount < 0 || discount >= 100) {
    throw new Error('Процент скидки должен быть от 0 до 99')
  }

  const total = items.reduce((acc, { price, quantity }) => acc + price * quantity, 0)
  return total * (1 - discount / 100)
}
