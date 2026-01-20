import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { AddBook } from './components/add-book/add-book';

export const routes: Routes = [
    {path:'books',component:BookList},
    {path:'add-books',component:AddBook}

];
