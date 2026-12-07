import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Task, TaskStatus } from './task.model';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private http = inject(HttpClient);

    getTasks() {
        return this.http.get<Task[]>('/api/tasks');
    }

    createTask(title: string) {
        return this.http.post<Task>('/api/tasks', { title });
    }

    renameTask(id: string, title: string)  {
        return this.http.patch<Task>(`/api/tasks/${id}`, { title });
    }

    deleteTask(id: string) {
        return this.http.delete<void>(`/api/tasks/${id}`);
    }

    moveTask(id: string, status: TaskStatus, order: number) {
        return this.http.patch<Task>(`/api/tasks/${id}/move`, { status, order });
    }
}