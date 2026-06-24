import { cloneGrid } from "./cloneGrid";
import { NODE_TYPES } from "@/constants/nodeTypes";

export function clearWalls(grid) {

    const newGrid = cloneGrid(grid);

    for (const row of newGrid) {
        for (const node of row) {

            if (node.type === NODE_TYPES.WALL) {
                node.type = NODE_TYPES.EMPTY;
            }

        }
    }

    return newGrid;
}