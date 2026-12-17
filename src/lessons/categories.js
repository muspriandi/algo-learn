import { T } from '../i18n.js';

// Level one of the sidebar and the home page. A topic joins one by setting `category`. To add a group
// (for example "Data type" with Integer and String), add it here and point the new topic files at it.
export const basics = { id: 'basics', title: T('Basics', 'Dasar') };
export const dataType = { id: 'data-type', title: T('Data type', 'Tipe data') };
export const programFlow = { id: 'flow', title: T('Program flow', 'Alur program') };
export const dataStructure = { id: 'data-structure', title: T('Data structure', 'Struktur data') };
export const algorithm = { id: 'algorithm', title: T('Algorithm', 'Algoritma') };
