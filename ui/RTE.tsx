import Editor from "./editor/Editor";
import { Root, Paragraph, TextNode, BoldText } from "./editor/types";
const RTE = () => {
    const root = new Root();
    const para = root.createChild('paragraph');
    para.createChild('text', 'Hello ');
    para.createChild('bold', 'world');
    para.createChild('text', '!');

    return (
        <>
            <Editor root={root} />
        </>
    )
}; 

export default RTE;