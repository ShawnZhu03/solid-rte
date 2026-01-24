type NodeTypes = "root" | "paragraph" | "text" | "bold";

type NodeData = {
  id: string;
  type: NodeTypes;
  value?: string;
  children?: string[];
  parent?: string | null;
};

type Selection = {
    anchor: {
        nodeId: string; 
        offset: number;
    };
    focus?: {
        nodeId: string;
        offset: number;
    }
}

type Tree = {
    nodes: Record<string, NodeData>;
}
export type { NodeData, Selection, Tree, NodeTypes };