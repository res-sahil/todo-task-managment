import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { SearchTitlePipe } from '../search-pipe';
import { Searchservice } from '../Service/searchservice';
@Component({
  selector: 'app-todo',
  imports: [RouterOutlet,FormsModule,CommonModule, SearchTitlePipe],
  templateUrl: './todo.html',
  styleUrl: './todo.css'
})
export class Todo implements OnInit {
  constructor(private searchService:Searchservice){}
  editId: number | null = null;
  taskTitle = "";
  task = "";
  searchText = '';
  tasklist: {
    id: number;
    title: string;
    task: string;
    completed?: boolean;
  }[] = [];

  ngOnInit() {
    this.loadTasks();
    this.searchService.search$.subscribe((value: any) => {
      this.searchText = value;
      console.log(this.searchText,"30")
    });
  }
  
  addTask() {
    if (this.taskTitle.trim() && this.task.trim()) {
      if (this.editId) {
        const index = this.tasklist.findIndex(t => t.id === this.editId);
        if (index !== -1) {
          this.tasklist[index] = {
            id: this.editId,
            title: this.taskTitle,
            task: this.task,
            completed: this.tasklist[index].completed
          };
        }
        this.editId = null;
      } else {
        this.tasklist.push({
          id: this.tasklist.length + 1,
          title: this.taskTitle,
          task: this.task,
          completed: false
        });
      }
      this.saveTasks(); 
      this.taskTitle = "";
      this.task = "";
    }
  }
  markCompleted(task: any) {
    task.completed = !task.completed;
    this.saveTasks();
  }
  deleteTask(taskid: number) {
    this.tasklist = this.tasklist.filter((item) => item.id !== taskid);
    this.saveTasks(); 
  }
  edittask(task: any) {
    console.log("Editing task:", task);
    this.taskTitle = task.title;
    this.task = task.task;
    this.editId = task.id;
  }
  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasklist));
  }
  loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      this.tasklist = JSON.parse(savedTasks);
    }
  }
}

