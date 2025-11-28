/* @refresh reload */
import { render } from "solid-js/web";
import "solid-devtools";
import "./index.css";
import { Router, Route } from "@solidjs/router";
import Note from "./note";
import App from "./App";
import Editor from "./RTE";
const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?"
  );
}

render(
  () => (
    <Router root={App}>
        <Route path="/editor" component={Editor} />
        <Route path="/note" component={Note} />
        <Route path="/note/:id" component={Note} />
    </Router>
  ),
  root!
);
