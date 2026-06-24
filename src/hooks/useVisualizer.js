import { bfs } from "@/algorithms/pathfinding/bfs";
import { dfs } from "@/algorithms/pathfinding/dfs";
import { dijkstra } from "@/algorithms/pathfinding/dijkstra";
import { astar } from "@/algorithms/pathfinding/astar";

export function useVisualizer() {

    async function visualize({
        algorithm,
        grid,
        startNode,
        endNode,
    }) {

        switch (algorithm.id) {

            case "bfs": {
                const result = bfs({
                    grid,
            startNode,
            endNode,
        });

        console.log(result);

        return result;
    }
    case "dijkstra": {
    const result = dijkstra({
        grid,
        startNode,
        endNode,
    });

    console.log(result);

    return result;
}
case "astar": {
    return astar({
        grid,
        startNode,
        endNode,
    });
}

    case "dfs": {
        const result = dfs({
            grid,
            startNode,
            endNode,
        });

        console.log(result);

        return result;
    }

    default:
        return {
            visitedNodes: [],
            shortestPath: [],
        };
}

    }

    return {
        visualize,
    };
}