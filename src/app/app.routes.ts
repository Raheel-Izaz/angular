import { Routes } from '@angular/router';
import { ReactiveUser } from './components/reactive-user/reactive-user';
import { Home } from './components/home/home';

export const routes: Routes = [
    {
        path: '', component: Home
    },
    {
        path: 'customers', component: ReactiveUser
    }
];
