import { Router } from 'express';
import { Task, STATUSES, PRIORITIES, TAGS} from '../models/tasks.model.js'
import { Board } from '../models/board.models.js';
import { exampleTasks } from '../seed/example-tasks.js';

export const tasksRouter = Router();

//GET

tasksRouter.get('/', async (req, res) => {

    const result = await Board.updateOne(
        { _id: req.ownerId },
        { $set: { lastSeenAt: new Date() } },
        { upsert: true },
    );

    if (result.upsertedCount === 1) {
        await Task.insertMany(exampleTasks(req.ownerId));
    }


    const tasks = await Task.find({ ownerId: req.ownerId }).sort({ status: 1, order: 1 });
    res.json(tasks);
});

//POST

tasksRouter.post('/', async (req, res) => {
    const status = req.body?.status ?? 'todo';


    // find the task with the highest order in the column

    const last = await Task.findOne({ ownerId: req.ownerId, status }).sort({ order: -1 });
    const order = last ? last.order + 1 : 0;

    const task = await Task.create({ title: req.body?.title, status, order, ownerId: req.ownerId });
    res.status(201).json(task);

});

//PATCH change titles

tasksRouter.patch('/:id', async (req, res) => {

    const { title, description, dueDate, priority, tag } = req.body ?? {};


    const update: { title?: string; description?: string; dueDate?: Date | null; priority?: string; tag?: string | null } = {};
    if (typeof title === 'string') update.title = title;
    if (typeof description === 'string') update.description = description;

    if (dueDate === null) update.dueDate = null;
    if (typeof dueDate === 'string') {
        const date = new Date(dueDate);
        if (Number.isNaN(date.getTime())) {
            res.status(400).json({ error: 'dueDate must be a valid date' });
            return;
        }
        update.dueDate = date;
    }

    if (priority !== undefined) {
        if(!(PRIORITIES as readonly string[]).includes(priority)) {
            res.status(400).json({ error: 'priority must be low, medium or high' });
            return;
        }
       update.priority = priority;
    }

    if (tag !== undefined) {
        if(tag !== null && !(TAGS as readonly string[]).includes(tag)) {
            res.status(400).json({ error: 'tag must be design, frontend, bug, backend or null' });
            return;
        }
        update.tag = tag;
    }

    if (Object.keys(update).length === 0) {
        res.status(400).json({ error: 'title, description, dueDate, priority or tag is needed' });
        return;
    }

    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, ownerId: req.ownerId },
        update,
        { returnDocument: 'after', runValidators: true },
    );

    if (!task) {
        res.status(404).json({ error: 'Task does not exist' });
        return;
    }

    res.json(task);

});

//PATCH Move a task (drag and drop)

tasksRouter.patch('/:id/move', async (req, res) => {
    const { status, order } = req.body ?? {};

    if (!(STATUSES as readonly string[]).includes(status) || !Number.isInteger(order) || order < 0) {
        res.status(400).json({ error: 'status och order (heltal >= 0 krävs)' });
        return;
    }

    const task = await Task.findOne({ _id: req.params.id, ownerId: req.ownerId });
    if (!task) {
        res.status(404).json({ error: 'Uppgiften finns inte' })
        return;
    }

    // 1. Close the gap in the old column
    await Task.updateMany(
        { ownerId: req.ownerId, status: task.status, order: { $gt: task.order } },
        { $inc: { order: -1 } },
    );

    // 2. Don't allow a position past the end of the new column
    const count = await Task.countDocuments({ ownerId: req.ownerId, status, _id: { $ne: task._id } });
    const newOrder = Math.min(order, count);

    // 3. Make room in the new column
    await Task.updateMany(
        { ownerId: req.ownerId, status, order: { $gte: newOrder }, _id: { $ne: task._id } },
        { $inc: { order: 1 } },
    );

    // 4. Put the task in its new place
    task.status = status;
    task.order = newOrder;
    await task.save();

    res.json(task);

});


//DELETE 

tasksRouter.delete('/:id', async (req, res) => {
    const task = await Task.findOneAndDelete({ _id: req.params.id, ownerId: req.ownerId });
    if (!task) {
        res.status(404).json({ error: 'Uppgiften finns inte' });
        return;
    }
    res.status(204).end();
});