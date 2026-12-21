import { Schema, model } from 'mongoose';

const boardSchema = new Schema({
    _id: { type: String },
    lastSeenAt: { type: Date, default: Date.now },
});

export const Board = model('Board', boardSchema);