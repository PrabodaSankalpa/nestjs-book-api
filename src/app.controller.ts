import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { BookService } from './app.service';
import { Book } from './FakeDatabase';

@Controller('books')
export class BooksController {
  constructor(private readonly bookService: BookService) { }

  @Get()
  getAllBooks(): Book[] {
    return this.bookService.getAllBooks();
  }

  @Get(':id')
  getBookById(@Param('id') id: string): Book | undefined {
    const bookId = +id;
    return this.bookService.getBookById(bookId);
  }

  @Post()
  addBook(@Body() book: Partial<Book>): Book | undefined {
    const bookData = book;
    if (!bookData.title || !bookData.author || !bookData.publicationYear) { return undefined; }
    return this.bookService.create(bookData);
  }

  @Put(':id')
  updateBook(@Param('id') id: string, @Body() book: Partial<Book>): Book | undefined {
    return this.bookService.update(+id, book);
  }

  @Delete(':id')
  deleteBook(@Param('id') id: string): Book[] | undefined {
    return this.bookService.delete(+id);
  }
}
