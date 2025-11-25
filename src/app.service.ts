import { Injectable } from '@nestjs/common';
import { Book, books } from './FakeDatabase';

@Injectable()
export class BookService {
  getAllBooks(): Book[] {
    return books
  }

  getBookById(id: number): Book | undefined {
    return books.find(book => book.id === id);
  }

  create(book: Partial<Book>): Book {
    const newId = books.length > 0 ? books[books.length - 1].id + 1 : 1;
    const newBook: Book = {
      id: newId,
      title: book.title ?? '',
      author: book.author ?? '',
      publicationYear: book.publicationYear ?? 0,
    };
    books.push(newBook);
    return newBook;
  }

  update(id: number, updateBookFields: Partial<Book>): Book | undefined {
      const currentBook = this.getBookById(id);
      if (!currentBook) {
        return undefined;
      }
      const updatedBook = { ...currentBook, ...updateBookFields };
      const index = books.findIndex(book => book.id === id);
      if (index !== -1) {
        books[index] = updatedBook;
      }
      return updatedBook;
  }

  delete(id: number): Book[] | undefined {
    return books.splice(id - 1, 1);
  }
}
