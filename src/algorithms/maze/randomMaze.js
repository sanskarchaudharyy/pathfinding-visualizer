import { cloneGrid } from "@/utils/cloneGrid";
import { NODE_TYPES } from "@/constants/nodeTypes";

export function randomMaze(grid) {
    const newGrid = cloneGrid(grid);

    for (const row of newGrid) {
        for (const node of row) {
            if (
                node.type === NODE_TYPES.START ||
                node.type === NODE_TYPES.END
            ) {
                continue;
            }

            node.type =
                Math.random() < 0.28
                    ? NODE_TYPES.WALL
                    : NODE_TYPES.EMPTY;
        }
    }

    return newGrid;
}