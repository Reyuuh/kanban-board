import { Board } from './models/board.models.js';
import { Task } from "./models/tasks.model.js"

const DAY_MS = 24 * 60 * 60 * 1000;

export async function deleteOldBoards(days: number) {
    const cutoff = new Date(Date.now() - days * DAY_MS);

    const oldBoards = await Board.find({ lastSeenAt: { $lt: cutoff } }).select('_id');
    const ids = oldBoards.map((board) => board._id);

    const tasks = await Task.deleteMany({ ownerId: { $in: ids } });
    const boards = await Board.deleteMany({ _id: { $in: ids } })

    return { boards: boards.deletedCount, tasks: tasks.deletedCount };
}