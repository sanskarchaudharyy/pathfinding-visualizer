import { GRID, START_NODE, END_NODE } from "@/constants/grid";
import { NODE_TYPES } from "@/constants/nodeTypes";

function createNode(row, col) {
    let type = NODE_TYPES.EMPTY;

    if (row === START_NODE.ROW && col === START_NODE.COL) {
        type = NODE_TYPES.START;
    }

    if (row === END_NODE.ROW && col === END_NODE.COL) {
        type = NODE_TYPES.END;
    }

    return {
        id: `${row}-${col}`,
        row,
        col,
        type,
        weight: 1,
        distance: Infinity,
        heuristic: 0,
        totalCost: Infinity,
        parent: null,
    };
}

export function createGrid() {
    const grid = [];

    for (let row = 0; row < GRID.ROWS; row++) {
        const currentRow = [];

        for (let col = 0; col < GRID.COLS; col++) {
            currentRow.push(createNode(row, col));
        }

        grid.push(currentRow);
    }

    return grid;
}