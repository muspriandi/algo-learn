import { variables } from './variables.js';
import { integers, floats, booleans, characters } from './types.js';
import { flow } from './flow.js';
import { arrays } from './arrays.js';
import { stacks } from './stacks.js';
import { queues } from './queues.js';
import { linkedlists } from './linkedlists.js';
import { hashtables } from './hashtables.js';
import { trees } from './trees.js';
import { graphs } from './graphs.js';
import { linearsearch } from './linearsearch.js';
import { binarysearch } from './binarysearch.js';

export const topics = [variables, integers, floats, booleans, characters, flow, arrays, stacks, queues, hashtables, linkedlists, trees, graphs, linearsearch, binarysearch];
// Topics grouped by category, in the order they first appear.
export const categories = [...new Map(topics.map(t => [t.category.id, t.category])).values()];
// Lesson ids are "<topic>/<n>" (1-based), matching the URL #/arrays/1.
export const flat = topics.flatMap(t => t.lessons.map((l, i) => ({ ...l, id: `${t.id}/${i + 1}`, topic: t, n: i + 1 })));
export const find = id => flat.find(l => l.id === id);
