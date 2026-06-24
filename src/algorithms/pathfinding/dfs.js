import { getNeighbors } from "../helpers/getNeighbors";
import { reconstructPath } from "../helpers/reconstructPath";

export function dfs({
    grid,
    startNode,
    endNode,
}) {
    const stack = [startNode];

    const visited = new Set();
    const previous = new Map();

    const visitedNodes = [];

    visited.add(startNode.id);

    while (stack.length > 0) {
        const currentNode = stack.pop();

        visitedNodes.push(currentNode);

        if (currentNode === endNode) {
            return {
                visitedNodes,
                shortestPath: reconstructPath(
                    previous,
                    endNode
                ),
            };
        }

        const neighbors = getNeighbors(
            currentNode,
            grid
        );

        // Reverse order for natural DFS traversal
        for (let i = neighbors.length - 1; i >= 0; i--) {
            const neighbor = neighbors[i];

            if (visited.has(neighbor.id)) {
                continue;
            }

            visited.add(neighbor.id);

            previous.set(
                neighbor,
                currentNode
            );

            stack.push(neighbor);
        }
    }

    return {
        visitedNodes,
        shortestPath: [],
    };
}