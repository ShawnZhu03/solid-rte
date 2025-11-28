import { For, Match, Switch } from "solid-js";
import { NodeData } from "./type";

type NodeRendererProps = {
  nodeId: string;
  nodes: Record<string, NodeData>;
};

const NodeRenderer = ({ nodeId, nodes }: NodeRendererProps) => {
  const node = () => nodes[nodeId];

  return (
    <Switch fallback={<span>Unknown</span>}>
      <Match when={node().type === "root"}>
        <div data-path={nodeId}>
          <For each={node().children}>
            {(childId) => <NodeRenderer nodeId={childId} nodes={nodes} />}
          </For>
        </div>
      </Match>
      <Match when={node().type === "paragraph"}>
        <p data-path={nodeId}>
          <For each={node().children}>
            {(childId) => <NodeRenderer nodeId={childId} nodes={nodes} />}
          </For>
        </p>
      </Match>
      <Match when={node().type === "text"}>
        <span data-path={nodeId}>{node().value}</span>
      </Match>
      <Match when={node().type === "bold"}>
        <strong data-path={nodeId}>{node().value}</strong>
      </Match>
    </Switch>
  );
};

export { NodeRenderer };