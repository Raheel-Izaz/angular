import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiUrl = "https://localhost:7242/api/Admin"

  constructor(private http: HttpClient) { }

  getAllbooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.apiUrl}/getAllBooks`);
  }


  
  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${this.apiUrl}/addBook`, book);
  }
}
