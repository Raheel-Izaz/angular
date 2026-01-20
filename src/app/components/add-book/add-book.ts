import { Component } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-book',
  imports: [FormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {
  
  book: Book = {
    title: '',
    description: '',
    author: ''
  };

  constructor(private bookService: BookService , private router : Router) {}

  addBook() {
    console.log('Submitting book:', this.book); // MUST appear

    this.bookService.addBook(this.book).subscribe({
      next: res => {
        console.log('Saved:', res),
        this.router.navigate(['/books']);
      },
      error: err => console.error(err),


    });
  }
}
