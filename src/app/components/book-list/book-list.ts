import { Component, ChangeDetectorRef } from '@angular/core';

import { Book } from '../../models/book';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
})
export class BookList {

  books: Book[] = [];
  constructor(private bookService: BookService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    console.log("Books List initialized");
    this.loadBooks();
    
  }
  loadBooks() {

    this.bookService.getAllbooks().subscribe({
      next: (data) => {
        this.books = data;
        this.cdr.detectChanges();
        console.log(this.books);
      },
      error: (err) => console.error(err)
    });
  }



























  // books$!: Observable<Book[]>;
  // constructor(private bookService: BookService) { }

  // ngOnInit(): void {
  //   console.log("Books List initialized");
  //   this.loadBooks();
  // }
  // loadBooks() {
  //   this.books$ = this.bookService.getAllbooks();
  // }
}
