
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todo } from './todo/todo';
import { Authentication } from './authentication/authentication';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Header } from './header/header';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet ,FormsModule,CommonModule,Todo, Authentication , Header ],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] 
})
export class App {

}
