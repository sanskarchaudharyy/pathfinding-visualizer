import { useState } from "react";

import { createGrid } from "@/utils/createGrid";
import { cloneGrid } from "@/utils/cloneGrid";
import { NODE_TYPES } from "@/constants/nodeTypes";

export function useGrid() {
    const [grid, setGrid] = useState(() => createGrid());

    function drawWall(row, col) {
        const newGrid = cloneGrid(grid);

        const node = newGrid[row][col];

        if (
            node.type === NODE_TYPES.START ||
            node.type === NODE_TYPES.END
        ) {
            return;
        }

        node.type = NODE_TYPES.WALL;

        setGrid(newGrid);
    }
    

    function eraseWall(row, col) {
        const newGrid = cloneGrid(grid);

        const node = newGrid[row][col];

        if (
            node.type === NODE_TYPES.START ||
            node.type === NODE_TYPES.END
        ) {
            return;
        }

        node.type = NODE_TYPES.EMPTY;

        setGrid(newGrid);
    }

    function updateGrid(updater) {
        setGrid(updater);
    }

    return {
        grid,
        updateGrid,
        drawWall,
        eraseWall,
    };
}