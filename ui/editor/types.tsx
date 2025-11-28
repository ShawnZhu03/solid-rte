import { For, JSX } from "solid-js";

class Node {
  value: string | null;
  children: Node[];
  path: number[];
  parent: Node | null;
  isLeaf: boolean;
  constructor(path: number[] = []) {
    this.children = [];
    this.value = null;
    this.path = path;
    this.parent = null;
    this.isLeaf = false;
  }
  setValue (value: string) {
    this.value = value;
  }
  createChild(type: string, value: string | null = null): Node {
    let newNode: Node;
    const childIndex = this.children.length;
    const childPath = [...this.path, childIndex];

    switch (type) {
      case "paragraph":
        newNode = new Paragraph(childPath);
        break;
      case "text":
        newNode = new TextNode(value || "", childPath);
        break;
      case "bold":
        newNode = new BoldText(value || "", childPath);
        break;
      default:
        throw new Error(`Unknown node type: ${type}`);
    }
    newNode.parent = this;
    this.children.push(newNode);
    return newNode;
  }

  render(): JSX.Element {
    throw new Error("Method not implemented.");
  }
}

class Root extends Node {
  constructor() {
    super([]);
  }

  render(): JSX.Element {
    return (
      <div data-path="root">
        <For each={this.children}>{(child) => child.render()}</For>
      </div>
    );
  }
}

class Paragraph extends Node {
  constructor(path: number[] = []) {
    super(path);
  }

  render(): JSX.Element {
    return (
      <p data-path={this.path.join("-")}>
        <For each={this.children}>{(child) => child.render()}</For>
      </p>
    );
  }
}

class BoldText extends Node {
  constructor(value: string, path: number[] = []) {
    super(path);
    this.value = value;
    this.isLeaf = true;
  }

  render(): JSX.Element {
    return <strong data-path={this.path.join("-")}>{this.value}</strong>;
  }
}

class TextNode extends Node {
  constructor(value: string, path: number[] = []) {
    super(path);
    this.value = value;
    this.isLeaf = true;
  }

  render(): JSX.Element {
    return <span data-path={this.path.join("-")}>{this.value}</span>;
  }
}

export { Root, Paragraph, BoldText, TextNode, Node };
