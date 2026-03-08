import { Routes } from '@angular/router';
import { PostDetails1 } from './pages/post-details/post-details';

export const routes: Routes = [
    {path: '' , redirectTo: '/ukayposting' , pathMatch:'full'},
    {path: 'ukayposting' , component: PostDetails1}
];
