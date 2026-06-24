import { NODE_TYPES } from "@/constants/nodeTypes";

export function getNeighbors(node, grid) {

    const neighbors = [];

    const directions = [
        [-1, 0],   // Up
        [0, 1],    // Right
        [1, 0],    // Down
        [0, -1],   // Left
    ];

    const rows = grid.length;
    const cols = grid[0].length;

    for (const [dr, dc] of directions) {

        const newRow = node.row + dr;
        const newCol = node.col + dc;

        if (
            newRow < 0 ||
            newRow >= rows ||
            newCol < 0 ||
            newCol >= cols
        ) {
            continue;
        }

        const neighbor = grid[newRow][newCol];

        if (neighbor.type === NODE_TYPES.WALL) {
            continue;
        }

        neighbors.push(neighbor);
    }

    return neighbors;
}