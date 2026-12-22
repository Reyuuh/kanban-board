export type TaskStatus = 'todo' | 'doing' | 'done';

export interface Task {
    id:string;
    title: string;
    description:string;
    dueDate: string | null;
    status: TaskStatus;
    order: number;
    createdAt: string;
    updatedAt: string;
}

export type TaskEdit = Pick<Task, 'title' | 'description' | 'dueDate'>;

