export type TaskStatus = 'todo' | 'doing' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskTag = 'design' | 'frontend' | 'bug' | 'backend';

export interface Task {
    id:string;
    title: string;
    description:string;
    dueDate: string | null;
    priority: TaskPriority;
    tag: TaskTag | null;
    status: TaskStatus;
    order: number;
    createdAt: string;
    updatedAt: string;
}

export type TaskEdit = Pick<Task, 'title' | 'description' | 'dueDate' | 'priority' | 'tag'>;


