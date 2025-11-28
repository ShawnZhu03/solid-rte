import { createContext, createResource, ParentComponent, useContext } from "solid-js";
import db, { Note } from "./dexie/db";

type NoteProviderValue = { 
    notes: () => Note[] | undefined;
    addNote: (title: string, content: string) => Promise<Number>;
    updateNote: (id: number, title: string, content: string) => Promise<Number>;
}
const NoteContext = createContext<NoteProviderValue>();

export const NoteProvider: ParentComponent = (props) => {
    const fetchNotes = async () => {
        const res = await db.notes.toArray();
        return res;
    }
    const addNote = async (title: string, content: string) => {
        const res = await db.notes.add({ title, content });
        mutate((prev) => [...(prev || []), { id: res, title, content }]);
        setTimeout(() => refetch(), 1000);
        return res;
    }
    const updateNote = async (id: number, title: string, content: string) => {
        const res = await db.notes.update(id, { title, content });
        mutate((prev) => prev?.map(note => note.id === id ? { id, title, content } : note));
        await refetch();
        return res;
    }

    const [notes, { mutate, refetch }] = createResource<Note[]>(fetchNotes);
    return (
        <NoteContext.Provider value={{ notes, addNote, updateNote}}>
            {props.children}
        </NoteContext.Provider>
    )
};

export const useNotes = () => {
  const context = useContext(NoteContext);
  if (!context) throw new Error("useNotes must be used within NotesProvider");
  return context;
};
