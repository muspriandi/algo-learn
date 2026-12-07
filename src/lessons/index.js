import { arrays } from './arrays.js';
import { stacks } from './stacks.js';

export const topics = [arrays, stacks];
// Lesson ids are "<topic>/<n>" (1-based), matching the URL #/arrays/1.
export const flat = topics.flatMap(t => t.lessons.map((l, i) => ({ ...l, id: `${t.id}/${i + 1}`, topic: t, n: i + 1 })));
export const find = id => flat.find(l => l.id === id);
