import { Routes } from '@angular/router';
import { Authentication } from './authentication/authentication';
import { Todo } from './todo/todo';
export const routes: Routes = [
    {path:'',component:Authentication},
    {path:'todo',component:Todo}, 
];



