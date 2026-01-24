import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book, BookCreateDTO } from '../models/book';
import { Genre } from '../models/genre';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiUrl = "https://localhost:7242/api/Admin"

  private http = inject(HttpClient);

  getAllbooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.apiUrl}/getAllBooks`);
  }

  addBook(book: BookCreateDTO): Observable<BookCreateDTO> {
    return this.http.post<BookCreateDTO>(`${this.apiUrl}/addBook`, book);
  }

  getGenres(): Observable<Genre[]> {
    return this.http.get<Genre[]>(`${this.apiUrl}/getGenres`);
  }
}
