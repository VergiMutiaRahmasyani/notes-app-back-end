import { nanoid } from "nanoid";

export const createNote = (req, res) => {
 const { title = 'untitled', tags, body } = req.body;
 const id = nanoid(16);
 const createdAt = new Date().toISOString();
 const updatedAt = createdAt;
 notes.push(newNote);
};