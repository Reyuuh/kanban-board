import { Injectable, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Task, TaskEdit, TaskStatus } from './task.model';
import { finalize } from "rxjs";

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);


  private readonly _tasks = signal<Task[]>([]);
  readonly tasks = this._tasks.asReadonly();

  private readonly _loading = signal(false);
  readonly loading = this._loading.asReadonly();

  private readonly _error = signal<string | null>(null);
  readonly error = this._error.asReadonly();

  clearError() {
    this._error.set(null);
  }

  load() {

    this._loading.set(true);
    this._error.set(null);


    this.http.get<Task[]>('/api/tasks')
      .pipe(finalize(() => this._loading.set(false)))
      .subscribe({
        next: tasks => this._tasks.set(tasks),
        error: () => this._error.set("Couldn't load tasks"),
      });
  }

  add(title: string) {
    this.http.post<Task>('/api/tasks', { title })
      .subscribe({
        next: created => this._tasks.update(list => [...list, created]),
        error: () => this._error.set("Couldn't add task"),
      });
  }

  update(id: string, changes: TaskEdit) {
    this.http.patch<Task>(`/api/tasks/${id}`,  changes )
      .subscribe({
        next: updated => this._tasks.update(list =>
          list.map(t => t.id === updated.id ? updated : t)),
        error: () => this._error.set("Couldn't update task"),
      });
  }



  remove(id: string) {
    this.http.delete<void>(`/api/tasks/${id}`)
      .subscribe({
        next: () => this._tasks.update(list => list.filter(t => t.id !== id)),
        error: () => this._error.set("Couldn't delete task"),
      });
  }


  move(id: string, status: TaskStatus, order: number) {
    const before = this._tasks();

    const task = before.find(t => t.id === id);
    if (!task) return;

    const others = before.filter(t => t.id !== id);

    const column = others.filter(t => t.status === status);

    column.splice(order, 0, { ...task, status });

    const renumbered = column.map((t, i) => ({ ...t, order: i }));

    const rest = others.filter(t => t.status !== status);
    this._tasks.set([...rest, ...renumbered]);

    this.http.patch<Task>(`/api/tasks/${id}/move`, { status, order })
      .subscribe({
        error: () => {
          this._tasks.set(before);
          this._error.set("Couldn't move task");
        },
      });
  }




}