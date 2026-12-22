import { Schema, model } from 'mongoose';

export const STATUSES = ['todo', 'doing', 'done'] as const;
export const PRIORITIES = ['low', 'medium', 'high'] as const;
export const TAGS = ['design', 'frontend', 'bug', 'backend'] as const;

const taskSchema = new Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 200 },
        status: { type: String, enum: STATUSES, default: 'todo', required: true },
        order: { type: Number, required: true, default: 0 },
        description: { type: String, trim: true, maxlength: 1000, default: ''},
        dueDate: { type: Date, default: null },
        priority: { type: String, enum: PRIORITIES, default: 'medium' },
        tag: { type: String, enum: TAGS, default: null },
        ownerId: {type: String, required: true, index: true},
    },
    {
        timestamps: true,
        toJSON: {
            versionKey: false,
            transform: (_doc, ret: Record<string, unknown>) => {
                ret.id = String(ret._id);
                delete ret._id;
                return ret;
            },
        },
    },
);

taskSchema.index({ ownerId: 1, status: 1, order: 1 });



export const Task = model('Task', taskSchema);