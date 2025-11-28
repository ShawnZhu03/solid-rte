import { createStore } from "solid-js/store";
import { NodeData } from "./type";
import { NodeRenderer } from "./renderer";
export const Editor = () => {
  const [tree, setTree] = createStore({
    nodes: {
      root: { id: "root", type: "root" as const, children: ["p1"] },
      p1: {
        id: "p1",
        type: "paragraph" as const,
        parent: "root",
        children: ["t1"],
      },
      t1: {
        id: "t1",
        type: "text" as const,
        parent: "p1",
        value: "Hello, World",
      },
    },
  });

  return <NodeRenderer nodeId="root" nodes={tree.nodes} />;
};
