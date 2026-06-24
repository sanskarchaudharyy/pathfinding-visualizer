import { getNeighbors } from "../helpers/getNeighbors";
import { reconstructPath } from "../helpers/reconstructPath";

export function bfs({
    grid,
    startNode,
    endNode,
}) {

    const queue = [startNode];

    const visited = new Set();

    const previous = new Map();

    const visitedNodes = [];

    visited.add(startNode.id);

    while (queue.length > 0) {

        const currentNode = queue.shift();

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

        for (const neighbor of neighbors) {

            if (visited.has(neighbor.id)) {
                continue;
            }

            visited.add(neighbor.id);

            previous.set(
                neighbor,
                currentNode
            );

            queue.push(neighbor);
        }
    }

    return {
        visitedNodes,
        shortestPath: [],
    };
}