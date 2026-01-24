import { SetStoreFunction } from "solid-js/store";
import { NodeData, NodeTypes, Tree, Selection } from "./type";
import { Accessor, Setter } from "solid-js";

export const createChild = (
  tree: Tree,
  setTree: SetStoreFunction<Tree>,
  selection: Selection,
  setSelection: Setter<Selection>,
  setCounter: Setter<number>,
  counter: Accessor<number>,
  options: { type: NodeTypes; value?: string }
) => {
  const anchorNode = tree.nodes[selection.anchor.nodeId];
  const parentId = anchorNode.type === "text" ? (anchorNode.parent ?? "root") : anchorNode.id;

  const id = `${counter()}`;
  const child: NodeData = {
    id,
    type: options.type,
    value: options.value,
    parent: parentId,
    children: options.type === "text" ? undefined : [],
  };

  setTree("nodes", child.id, child);
  setTree("nodes", parentId, "children", (prev) => [...(prev || []), child.id]);
  setCounter(counter() + 1);
  const nextOffset = options.value ? options.value.length : 0;
  setSelection({ anchor: { nodeId: child.id, offset: nextOffset } });

  return child.id;
};

export const updateNodeValue = (
  selection: Selection,
  setSelection: Setter<Selection>,
  tree: Tree,
  setTree: SetStoreFunction<Tree>,
  nodeId: string,
  value: string
) => {
  const curVal = tree.nodes[nodeId].value || "";
  const insertAt = selection.anchor.offset || 0;
  const newVal = curVal.slice(0, insertAt) + value + curVal.slice(insertAt);
  setTree("nodes", nodeId, "value", newVal);
  setSelection({ anchor: { nodeId, offset: insertAt + value.length } });

};