import "./Grid.css";
import Node from "./Node";

import { NODE_TYPES } from "@/constants/nodeTypes";

function Grid({
    grid,
    drawWall,
    eraseWall,
    isMousePressed,
    drawMode,
    handleMouseDown,
    handleMouseUp,
}) {
    function onMouseDown(node) {
        if (
            node.type === NODE_TYPES.START ||
            node.type === NODE_TYPES.END
        ) {
            return;
        }

        const mode =
            node.type === NODE_TYPES.WALL
                ? "erase"
                : "draw";

        handleMouseDown(mode);

        if (mode === "draw") {
            drawWall(node.row, node.col);
        } else {
            eraseWall(node.row, node.col);
        }
    }

    function onMouseEnter(node) {
        if (!isMousePressed) return;

        if (drawMode === "draw") {
            drawWall(node.row, node.col);
        }

        if (drawMode === "erase") {
            eraseWall(node.row, node.col);
        }
    }

    return (
        <div
            className="grid"
            onMouseLeave={handleMouseUp}
        >
            {grid.map((row, rowIndex) => (
                <div
                    key={rowIndex}
                    className="grid-row"
                >
                    {row.map((node) => (
                        <div
                            key={node.id}
                            onMouseDown={() => onMouseDown(node)}
                            onMouseEnter={() => onMouseEnter(node)}
                            onMouseUp={handleMouseUp}
                        >
                            <Node node={node} />
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
}

export default Grid;