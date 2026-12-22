import { Component, input, output, viewChild, effect, ElementRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { CdkMenu, CdkMenuItem, CdkMenuTrigger } from '@angular/cdk/menu';
import { Task, TaskEdit, TaskPriority, TaskTag } from '../tasks/task.model';

@Component({
  imports: [DatePipe, CdkMenu, CdkMenuItem, CdkMenuTrigger],
  selector: 'app-task-card',
  styleUrl: './task-card.css',
  templateUrl: './task-card.html',
})
export class TaskCard {

  readonly task = input.required<Task>();
  readonly editing = input(false);
  readonly editStart = output<void>();
  readonly save = output<TaskEdit>();
  readonly editCancel = output<void>();
  readonly remove = output<void>();

  protected submit(title: string, description: string, dueDate: string, priority: string, tag: string) {
    this.save.emit({ title, description, dueDate: dueDate || null, priority: priority as TaskPriority, tag: (tag || null ) as TaskTag | null })
  }

  private readonly editInput = viewChild<ElementRef<HTMLInputElement>>('editInput');

  constructor() {
    effect(() => {
      const input = this.editInput();
      if (input) {
        input.nativeElement.focus();
        input.nativeElement.select();
      }
    });
  }

}
