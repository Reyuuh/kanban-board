function daysFromNow(days: number) {
    const date = new Date();
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCDate(date.getUTCDate() + days);
    return date;
}

export function exampleTasks(ownerId: string) {

    return [
        { ownerId, status: 'todo', order: 0, title: 'Drag me to In progress', description: 'Cards can be moved between columns and reordered within a column.', priority: 'high', tag: 'frontend', dueDate: daysFromNow(2) },
        { ownerId, status: 'todo', order: 1, title: 'Edit me', description: 'Open the ••• menu and choose Edit to change the title, description, due date, priority and tag.', priority: 'medium', tag: 'design', dueDate: daysFromNow(5) },
        { ownerId, status: 'todo', order: 2, title: 'Add your own task', description: 'Type in the field at the top and press Add.', priority: 'low' },
        { ownerId, status: 'doing', order: 0, title: 'Explore the board', description: 'Test things out!', priority: 'medium', tag: 'backend', dueDate: daysFromNow(7) },
        { ownerId, status: 'done', order: 0, title: 'Delete me', description: 'Open the ••• menu and choose Delete.', priority: 'low', tag: 'bug' },
    ];
}