type NodeData = {
  id: string;
  type: "root" | "paragraph" | "text" | "bold";
  value?: string;
  children?: string[];
  parent?: string | null;
};



export type { NodeData };