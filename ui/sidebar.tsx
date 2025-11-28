import BarsIcon from "./assets/bars";
import {
  createEffect,
  createResource,
  createSignal,
  For,
  onMount,
  Show,
} from "solid-js";
import db from "./dexie/db";
import { useNotes } from "./useNote";

export default function Sidebar() {
  const [open, setOpen] = createSignal(true);
  const { notes } = useNotes();

  return (
    <div
      class={`bg-secondary transition-all duration-300 ${
        open() ? "w-40" : "w-10"
      }`}
    >
      <div class="relative">
        <button
          class="absolute top-2 right-2 hover:cursor-pointer"
          onClick={() => setOpen(!open())}
        >
          <BarsIcon />
        </button>
        <Show when={open()}>
          <h1 class="text-primary inline "> Notes: </h1>
          <div class="flex flex-col w-full flex-wrap text-primary">
            <For each={notes()}>
              {(note) => (
                <a href={`/note/${note.id}`}>
                  <div class="block px-2 py-2 hover:bg-accent hover:cursor-pointer">
                      {note.title}
                  </div>
                </a>
              )}
            </For>
            <div>
              <a href="/note/">new note +</a>
            </div>
          </div>
        </Show>
      </div>
    </div>
  );
}
