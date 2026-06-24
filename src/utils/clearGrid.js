import { cloneGrid } from "./cloneGrid";
import { NODE_TYPES } from "@/constants/nodeTypes";

export function clearGrid(grid) {
    const newGrid = cloneGrid(grid);

    for (const row of newGrid) {
        for (const node of row) {

            if (
                node.type === NODE_TYPES.VISITED ||
                node.type === NODE_TYPES.PATH
            ) {
                node.type = NODE_TYPES.EMPTY;
            }

            node.distance = Infinity;
            node.totalCost = Infinity;
            node.heuristic = 0;
            node.parent = null;
        }
    }

    return newGrid;
}