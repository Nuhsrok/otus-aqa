function greet(name: string): string {
  return `Hello, ${name}!`
}
console.log(greet('World'))

const book: { title?: string; author?: string } = {}

book.title = 'JavaScript Basics'
book.author = 'unknown'

book.title = 'Ivan Ivanov'

console.log(book)

delete book.title

console.log(book)
