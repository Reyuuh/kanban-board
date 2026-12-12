import { Component, inject } from '@angular/core';
import { Board } from './board/board';
import { TaskForm } from './task-form/task-form';
import { TaskService } from './tasks/task.service';


@Component({
  selector: 'app-root',
  imports: [Board, TaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly taskService = inject(TaskService)
}


