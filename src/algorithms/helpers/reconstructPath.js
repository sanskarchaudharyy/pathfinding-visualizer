export function reconstructPath(previous, endNode) {

    const shortestPath = [];

    let currentNode = endNode;

    while (currentNode) {

        shortestPath.push(currentNode);

        currentNode = previous.get(currentNode);
    }

    return shortestPath.reverse();
}