export function heuristic(nodeA, nodeB) {
    return (
        Math.abs(nodeA.row - nodeB.row) +
        Math.abs(nodeA.col - nodeB.col)
    );
}