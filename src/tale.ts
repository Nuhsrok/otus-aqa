export function kolobok(name: string): string {
  switch (name) {
    case 'дедушка':
      return 'Я от дедушки ушёл'
    case 'заяц':
      return 'Я от зайца ушёл'
    case 'лиса':
      return 'Меня съели'
    default:
      return 'А ты кто?'
  }
}

export const newYear = (name: string): string => `${name}! ${name}! ${name}!`
