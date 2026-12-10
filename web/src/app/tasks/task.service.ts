import { Injectable, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Task, TaskStatus } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private http = inject(HttpClient);


      private readonly _tasks = signal <Task[]>([]);
      readonly tasks = this._tasks.asReadonly();

      load() {
        this.http.get<Task[]>('/api/tasks')
        .subscribe(tasks => this._tasks.set(tasks));
      }

      add(title: string) {
        this.http.post<Task>('/api/tasks', { title })
        .subscribe(created => this._tasks.update(list => [...list, created]))
      }

      rename(id: string, title: string) {
        this.http.patch<Task>(`/api/tasks/${id}`, { title })
        .subscribe(updated => this._tasks.update( list => 
            list.map(t => t.id === updated.id ? updated : t )));
      }

      remove(id: string) {
        this.http.delete<void>(`/api/tasks/${id}`)
        .subscribe(() => this. _tasks.update(list => list.filter(t => t.id !== id)));
      }

      move(id: string, status: TaskStatus, order: number) {
        this.http.patch<Task>(`/api/tasks/${id}/move`, { status, order})
        .subscribe(() => this.load());
      }
    
    

    
}