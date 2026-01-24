import { Component, inject } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book, BookCreateDTO } from '../../models/book';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Genre } from '../../models/genre';

@Component({
  selector: 'app-add-book',
  imports: [ReactiveFormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css',
})
export class AddBook {


  private bookService = inject(BookService)
  private fb = inject(FormBuilder)
  private rtr = inject(Router)

  genres: Genre[] = [];

  bookForm = this.fb.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    author: ['', Validators.required],
    genreId: [0, Validators.required]
  });
  
  ngOnInit() {
    this.getGenres();
  } 

  addBook() {
    const book: BookCreateDTO = this.bookForm.getRawValue()
    this.bookService.addBook(book).subscribe({
      next: () => {
        this.bookForm.reset();
        this.rtr.navigate(["/books"])
      },
    })
  }


  getGenres() {
    return this.bookService.getGenres().subscribe(
      {
        next: (data) => {
          this.genres = data;
          console.log(this.genres);
          
        },
        error: (err) => {
          console.error('Error fetching genres:', err);
          return [];
        }
      }
    );
  }
  // book: Book = {
  //   title: '',
  //   description: '',
  //   author: ''
  // };

  // constructor(private bookService: BookService , private router : Router) {}

  // addBook() {
  //   console.log('Submitting book:', this.book);

  //   this.bookService.addBook(this.book).subscribe({
  //     next: res => {
  //       console.log('Saved:', res),
  //       this.router.navigate(['/books']);
  //     },
  //     error: err => console.error(err),


  //   });
  // }
}
