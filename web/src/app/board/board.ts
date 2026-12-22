import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../tasks/task.service';
import { Task, TaskStatus, TaskEdit } from '../tasks/task.model';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { TaskCard } from '../task-card/task-card';
@Component({
  imports: [CdkDropListGroup, CdkDropList, CdkDrag, CdkScrollable, TaskCard],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {

  private taskService = inject(TaskService);
  protected readonly tasks = this.taskService.tasks;
  protected readonly loading = this.taskService.loading;
  protected readonly editingId = signal<string | null>(null);


  protected readonly columns: { status: TaskStatus; title: string, color: string}[] = [
    { status: 'todo', title: 'To do', color: 'var(--color-status-todo)' },
    { status: 'doing', title: 'In progress', color: 'var(--color-status-in-progress)' },
    { status: 'done', title: 'Done', color: 'var(--color-status-done)' },

  ];

  constructor() {
    this.taskService.load();
  }
  
  protected taskFor(status: TaskStatus) {
    return this.tasks().filter( t => t.status === status);
  }

  protected remove(id: string){
    this.taskService.remove(id);
  }

  protected startEdit(id :string) {
    this.editingId.set(id);
  }

  protected cancelEdit() {
    this.editingId.set(null);
  }

 protected saveEdit(id: string, changes: TaskEdit) {
  const title = changes.title.trim();
  if (title) this.taskService.update(id, {title, description: changes.description.trim(), dueDate: changes.dueDate });
  this.cancelEdit();
 }

  protected drop(event: CdkDragDrop<Task[]>) {
    const task: Task = event.item.data;
    const newStatus = event.container.id as TaskStatus;
    const newOrder = event.currentIndex;

    if (event.previousContainer === event.container && event.previousIndex === newOrder) return;

    this.taskService.move(task.id, newStatus, newOrder);
  }


}
