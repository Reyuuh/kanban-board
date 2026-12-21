export function exampleTasks(ownerId: string) {

    return [
        { ownerId, status: 'todo', order: 0, title: 'Drag me to In progress', description: 'Cards can be moved between column and reordered within a column' },
        { ownerId, status: 'todo', order: 1, title: 'Edit me', description: 'Open the ••• menu and choose Edit to change the title and description.' },
        { ownerId, status: 'todo', order: 2, title: 'Add your own task', description: 'Type in the field at the top and press Add.' },
        { ownerId, status: 'doing', order: 0, title: 'Explore the board', description: 'Test things out!' },
        {ownerId, status: 'done', order: 0, title: 'Delete me', description: 'Open the ••• menu and choose Delete'},
    ];


}