import { nanoid } from "nanoid";
import notes from "./notes.js";

export const createNote = (req, res) => {
 const { title = 'untitled', tags, body } = req.body;
 const id = nanoid(16);
 const createdAt = new Date().toISOString();
 const updatedAt = createdAt;
 const newNote = { id, title, tags, body, createdAt, updatedAt };
 notes.push(newNote);
};