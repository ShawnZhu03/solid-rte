import { createSignal, createResource, createEffect } from "solid-js";
import db from "./dexie/db";
import { useParams } from "@solidjs/router";
import { useNotes } from "./useNote";

export default function Note() {
  const params = useParams();
  const { addNote, updateNote } = useNotes();
  const [title, setTitle] = createSignal("");
  const [content, setContent] = createSignal("");

   const fetchNote = async (id: string) => {
    try {
      console.log("Fetching note with id:", id);
      const res = await db.notes.get(Number(id));
      setContent(res?.content || "");
      setTitle(res?.title || "");
      return res;
    } catch (error) {
      console.error("Failed to fetch note:", error);
    }
  };
  const [note] = createResource(() => params.id, fetchNote);

  const saveNote = async () => {
    try {
      if (params.id) {
        const note = await updateNote(Number(params.id), title(), content());
      } else {
        const note = await addNote(title(), content());
      }
    } catch (error) {
      console.error("Failed to save note:", error);
    }
  };

  return (
    <div class="flex-1 flex relative">
      <div class="w-full">
        <input
          class="w-full p-4 text-2xl font-bold border-b-2 border-accent focus:outline-none"
          type="text"
          placeholder="Note Title"
          value={title()}
          onInput={(e) => setTitle(e.currentTarget.value)}
        />
        <textarea
          class="w-full h-full resize-none"
          placeholder="Write something..."
          value={content()}
          onInput={(e) => setContent(e.currentTarget.value)}
        ></textarea>
      </div>
      <button
        onclick={saveNote}
        class="absolute bottom-8 right-8 bg-accent text-secondary px-8 py-2 rounded-lg hover:bg-primary/80 hover:cursor-pointer"
      >
        Save
      </button>
    </div>
  );
}
