export { }

// Iterator
interface Iterator<T> {
  hasNext(): boolean;
  next(): T
}

class BookCollection {
  private books: string[] = []

  addBook(book: string): void {
    this.books.push(book)
  }

  getBooks(): string[] {
    return this.books
  }
}

class BookIterator implements Iterator<string> {
  private index = 0;

  constructor(private books: string[]) { }

  hasNext(): boolean {
    return this.index < this.books.length
  }

  next(): string {
    return this.books[this.index++]
  }
}

// uso del patron
const bookCollection = new BookCollection();
bookCollection.addBook("Clean code");
bookCollection.addBook("Desing Patterns");
bookCollection.addBook("Refactoring");

const interator = new BookIterator(bookCollection.getBooks());

while (interator.hasNext()) {
  console.log(interator.next());
}
