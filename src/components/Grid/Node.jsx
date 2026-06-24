import { memo } from "react";

import "./Node.css";

function Node({ node }) {
    return (
        <div
            id={node.id}
            className={`node ${node.type}`}
        ></div>
    );
}

export default memo(Node);