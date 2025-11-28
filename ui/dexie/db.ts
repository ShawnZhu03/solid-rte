import Dexie, { type EntityTable } from "dexie"

var db = new Dexie("NotesDatabase") as Dexie & {
    notes: EntityTable<Note, 'id'>;
};

export interface Note {
    id: number;
    title: string;
    content: string;
}

db.version(1).stores({
  notes: "++id, title"
});

export default db;