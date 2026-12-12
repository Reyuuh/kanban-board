import { Component, input, output } from '@angular/core';
import { Task } from '../tasks/task.model';

@Component({
  imports: [],
  selector: 'app-task-card',
  styleUrl: './task-card.css',
  templateUrl: './task-card.html',
})
export class TaskCard {

  readonly task = input.required<Task>();
  readonly editing = input(false);

  readonly editStart = output<void>();
  readonly rename = output<string>();
  readonly editCancel = output<void>();
  readonly remove = output<void>();
}
