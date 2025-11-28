import { For } from "solid-js";
import { createStore, produce } from "solid-js/store";
import { Node } from "./types";
import { root } from "solid-js/web/types/core.js";
type EditorProps = {
    root: Node;
}

type EditorState = {
    root: Node;
    curNode: Node | null;
}

const Editor = (props : EditorProps) => {
    const [tree, setTree] = createStore<EditorState>({ root: props.root, curNode: null });
    const getNodeByPath = (path: number[]) : Node | null => {
        let cur = props.root;
        for (let index of path) { 
            if (!cur.children[index]) {
                return null;
            }
            cur = cur.children[index];
        }
        return cur;
    }
    const clickHandler = (e: MouseEvent) => {
        const path = (e.target as HTMLElement).getAttribute('data-path');
        const node = getNodeByPath(path ? path.split('-').map(num => parseInt(num)) : []);
        if (node) {
            setTree("curNode", node);
        }
        console.log('Clicked node:', node);
    }

    const keyPressHandler = (e: KeyboardEvent) => {
        console.log(e);

        if (tree.curNode) {
            if (tree.curNode.isLeaf) {
                tree.curNode.setValue(tree.curNode.value + e.key);
                console.log(tree.curNode);
                setTree(produce((s) => {
                    // No structural changes, just updating value
                }));
            }
        }
        

    }

    const keyDownHandler = (e: KeyboardEvent) => {
        const key = e.key;
       
        switch (key) {
            case 'Enter':
                console.log('Enter pressed');
                if (tree.curNode) {
                    const parent = tree.curNode.parent;
                    if (parent) {
                        const newPara = parent.createChild('paragraph');
                        console.log(tree.root);
                        setTree("curNode", newPara);
                        setTree("root", { ...tree.root });
                    } else {
                        const newPara = tree.curNode.createChild('paragraph');
                        console.log(tree.root);
                        setTree(produce((s) => {
                        }));
                        setTree("curNode", newPara);
                    }
                }
                break;
            default:
                break;
        }

    }

    return (
        <div contentEditable={true} class="p-4 border" onKeyPress={keyPressHandler} onKeyDown={keyDownHandler} onClick={clickHandler}>
            {tree.root.render()}
        </div>
    )
}

export default Editor;