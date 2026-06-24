import { MinHeap } from "../datastructures/MinHeap";
import { getNeighbors } from "../helpers/getNeighbors";
import { reconstructPath } from "../helpers/reconstructPath";

export function dijkstra({
    grid,
    startNode,
    endNode,
}) {
    const heap = new MinHeap(
    (a, b) => a.distance - b.distance
);

    const visitedNodes = [];
    const previous = new Map();
    const visited = new Set();

    // Reset nodes
    for (const row of grid) {
        for (const node of row) {
            node.distance = Infinity;
        }
    }

    startNode.distance = 0;

    heap.insert(startNode);

    while (!heap.isEmpty()) {
        const currentNode = heap.extractMin();

        if (!currentNode) break;

        // Skip duplicate entries from heap
        if (visited.has(currentNode.id)) {
            continue;
        }

        visited.add(currentNode.id);

        if (currentNode.distance === Infinity) {
            break;
        }

        visitedNodes.push(currentNode);

        if (currentNode === endNode) {
            return {
                visitedNodes,
                shortestPath: reconstructPath(previous, endNode),
            };
        }

        const neighbors = getNeighbors(currentNode, grid);

        for (const neighbor of neighbors) {

            if (visited.has(neighbor.id)) {
                continue;
            }

            const newDistance =
                currentNode.distance + neighbor.weight;

            if (newDistance < neighbor.distance) {

                neighbor.distance = newDistance;

                previous.set(
                    neighbor,
                    currentNode
                );

                heap.insert(neighbor);
            }
        }
    }

    return {
        visitedNodes,
        shortestPath: [],
    };
}