import { Component, inject } from '@angular/core';
import { TaskService } from '../tasks/task.service';

@Component({
  selector: 'app-task-form',
  styleUrl: './task-form.css',
  templateUrl: './task-form.html',
})
export class TaskForm {
  private taskService = inject(TaskService)

  protected submit(input: HTMLInputElement) {
    const trimmed = input.value.trim();
    if (!trimmed) return;
    this.taskService.add(trimmed);
    input.value = '';
  }

}
