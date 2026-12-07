import { Component, inject, signal } from '@angular/core';
import { TaskService } from '../tasks/task.service';
import { Task, TaskStatus } from '../tasks/task.model';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';

@Component({
  imports: [CdkDropListGroup, CdkDropList, CdkDrag,],
  selector: 'app-board',
  styleUrl: './board.css',
  templateUrl: './board.html',
})
export class Board {

  private taskService = inject(TaskService);
  protected readonly tasks = signal<Task[]>([]);

  constructor() {
    this.load();
  }

  load() {
    this.taskService.getTasks().subscribe(tasks => this.tasks.set(tasks));
  }


  protected readonly columns: { status: TaskStatus; title: string }[] = [
    { status: 'todo', title: 'To do' },
    { status: 'doing', title: 'Doing' },
    { status: 'done', title: 'Done' },

  ];

  protected tasksFor(status: TaskStatus) {
    return this.tasks().filter(t => t.status === status);
  }

  protected add(title: string) {
    const trimmed = title.trim();

    if (!trimmed) return;

    this.taskService.createTask(trimmed).subscribe(created => {
      this.tasks.update(list => [...list, created]);
    });

  }

  protected remove(id: string) {

    this.taskService.deleteTask(id).subscribe(() => {
      this.tasks.update(list => list.filter(task => task.id !== id));
    });
  }

  protected readonly editingId = signal<string | null>(null);

  protected startEdit(id: string) {
    this.editingId.set(id);
  }

  protected cancelEdit() {
    this.editingId.set(null);
  }

  protected saveEdit(id: string, title: string) {
    const trimmed = title.trim();
    if (!trimmed) {
      this.cancelEdit();
      return;
    }

    this.taskService.renameTask(id, trimmed).subscribe(updated => {
      this.tasks.update(list => list.map(t => t.id === updated.id ? updated : t));
      this.cancelEdit();
    });
  }
  protected drop(event: CdkDragDrop<Task[]>) {
    const task: Task = event.item.data;
    const newStatus = event.container.id as TaskStatus;
    const newOrder = event.currentIndex;

    if (event.previousContainer === event.container && event.previousIndex === newOrder) {
      return;
    }
    this.taskService.moveTask(task.id, newStatus, newOrder).subscribe(() => this.load());

  }
}
