import {ParentComponent } from "solid-js";
import Sidebar from "./sidebar";
import { NoteProvider } from "./useNote";

const App : ParentComponent = (props) => {
  // const [sidebarOpen, setSidebarOpen] = createSignal(true);
    return ( 
      <NoteProvider>
        <main class={`h-screen w-screen flex flex-row`}>
          <Sidebar />
          {props.children}
        </main>
      </NoteProvider>
    )
    
};

export default App;
