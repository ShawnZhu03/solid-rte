import { createStore } from "solid-js/store";
import { NodeData, Selection, Tree } from "./type";
import { NodeRenderer } from "./renderer";
import { createSignal } from "solid-js";
import { onKeyPress, onClick } from "./handlers";

export const Editor = () => {
  const [counter, setCounter] = createSignal(1);

  const [tree, setTree] = createStore<Tree>({
    nodes: {
      root: { id: "root", type: "root" as const, children: [] },
    },
  });

  const [selection, setSelection] = createSignal<Selection>({
    anchor: { nodeId: "root", offset: 0 },
    focus: undefined,
  });

  const keyPressHandler = (e: KeyboardEvent) =>
    onKeyPress(e, {
      tree,
      setTree,
      selection: selection(),
      setSelection,
      counter,
      setCounter,
    });

  const clickHandler = (e: MouseEvent) =>
    onClick(e, {
      tree,
      setTree,
      selection: selection(),
      setSelection,
      counter,
      setCounter,
    });

  return (
    <div
      class="w-full h-full"
      contentEditable={true}
      onClick={clickHandler}
      onKeyPress={keyPressHandler}
    >
      <NodeRenderer nodeId="root" nodes={tree.nodes} />
    </div>
  );
};
