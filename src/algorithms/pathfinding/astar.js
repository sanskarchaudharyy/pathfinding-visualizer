import { MinHeap } from "../datastructures/MinHeap";
import { getNeighbors } from "../helpers/getNeighbors";
import { reconstructPath } from "../helpers/reconstructPath";
import { heuristic } from "../helpers/heuristic";

export function astar({
    grid,
    startNode,
    endNode,
}) {
    const heap = new MinHeap(
        (a, b) => a.totalCost - b.totalCost
    );

    const visitedNodes = [];
    const previous = new Map();
    const visited = new Set();

    // Reset all nodes
    for (const row of grid) {
        for (const node of row) {
            node.distance = Infinity;
            node.totalCost = Infinity;
        }
    }

    startNode.distance = 0;
    startNode.totalCost = heuristic(startNode, endNode);

    heap.insert(startNode);

    while (!heap.isEmpty()) {
        const currentNode = heap.extractMin();

        if (!currentNode) break;

        // Skip duplicate nodes
        if (visited.has(currentNode.id)) {
            continue;
        }

        visited.add(currentNode.id);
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

                neighbor.totalCost =
                    newDistance +
                    heuristic(neighbor, endNode);

                previous.set(neighbor, currentNode);

                heap.insert(neighbor);
            }
        }
    }

    return {
        visitedNodes: [],
        shortestPath: [],
    };
}