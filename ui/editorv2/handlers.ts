import { SetStoreFunction } from "solid-js/store";
import { Accessor, Setter } from "solid-js";
import { Tree, Selection } from "./type";
import { createChild, updateNodeValue } from "./operations";

type HandlerContext = {
	tree: Tree;
	setTree: SetStoreFunction<Tree>;
	selection: Selection;
	setSelection: Setter<Selection>;
	counter: Accessor<number>;
	setCounter: Setter<number>;
};

export const onKeyPress = (e: KeyboardEvent, ctx: HandlerContext) => {
	const key = e.key;
	console.log(e);
	if (key.length === 1) {
		const sel = ctx.selection;
		const isPoint = !sel.focus || (sel.focus.nodeId === sel.anchor.nodeId && sel.focus.offset === sel.anchor.offset);
		if (isPoint) {
			const anchorNode = ctx.tree.nodes[sel.anchor.nodeId];
			e.preventDefault();
			if (anchorNode.type === "text") {
				updateNodeValue(ctx.selection, ctx.setSelection, ctx.tree, ctx.setTree, anchorNode.id, key);
				
			} else {
				const newId = createChild(ctx.tree, ctx.setTree, sel, ctx.setSelection, ctx.setCounter, ctx.counter, { type: "text", value: key });
			}
			return;
		}
	}

	switch (key) {
		case "Enter":
			e.preventDefault();
			createChild(ctx.tree, ctx.setTree, ctx.selection, ctx.setSelection, ctx.setCounter, ctx.counter, { type: "paragraph" });
			break;
		default:
			break;
	}
};

const findNodeId = (node: Node | null): string | undefined => {
	let el: HTMLElement | null = null;
	if (node) {
		el = node instanceof HTMLElement ? node : (node as any).parentElement ?? null;
	}
	while (el) {
		const id = el.getAttribute("data-node-id") || el.getAttribute("data-path");
		if (id) return id;
		el = el.parentElement;
	}
	return undefined;
};

export const onClick = (e: MouseEvent, ctx: HandlerContext) => {
	const sel = window.getSelection();
	if (!sel) return;

	const anchorId = findNodeId(sel.anchorNode);
	const focusId = findNodeId(sel.focusNode);

	if (!anchorId) {
		const fallbackId = findNodeId(e.target as Node);
		if (!fallbackId) return;
		ctx.setSelection({ anchor: { nodeId: fallbackId, offset: 0 } });
		return;
	}

	const anchorOffset = sel.anchorOffset || 0;
	if (sel.isCollapsed) {
		ctx.setSelection({ anchor: { nodeId: anchorId, offset: anchorOffset } });
		return;
	}

	const focusOffset = sel.focusOffset || 0;
	ctx.setSelection({
		anchor: { nodeId: anchorId, offset: anchorOffset },
		focus: focusId
			? { nodeId: focusId, offset: focusOffset }
			: { nodeId: anchorId, offset: focusOffset },
	});
};