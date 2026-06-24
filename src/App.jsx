import { useState } from "react";

import { clearGrid } from "@/utils/clearGrid";
import Navbar from "@/components/Navbar/Navbar";
import Layout from "@/components/Layout/Layout";
import Sidebar from "@/components/Sidebar/Sidebar";
import Grid from "@/components/Grid/Grid";

import Legend from "@/components/Legend/Legend";
import { clearWalls } from "@/utils/clearWalls";
import { useGrid } from "@/hooks/useGrid";
import { useMouse } from "@/hooks/useMouse";
import { useVisualizer } from "@/hooks/useVisualizer";

import { algorithmOptions } from "@/constants/algorithms";
import { mazeOptions } from "@/constants/maze";
import { speedOptions } from "@/constants/speeds";
import { NODE_TYPES } from "@/constants/nodeTypes";

import { randomMaze } from "@/algorithms/maze/randomMaze";
import { resetGrid } from "@/utils/resetGrid";
import { cloneGrid } from "@/utils/cloneGrid";
import { sleep } from "@/utils/sleep";
import { ANIMATION_SPEED } from "@/constants/animation";

function App() {
    const {
        grid,
        updateGrid,
        drawWall,
        eraseWall,
    } = useGrid();

    const {
        isMousePressed,
        drawMode,
        handleMouseDown,
        handleMouseUp,
    } = useMouse();

    const { visualize } = useVisualizer();

    const [algorithm, setAlgorithm] = useState(
        algorithmOptions[2]
    );
    const [stats, setStats] = useState({

    algorithm: "-",

    visited: 0,

    path: 0,

    time: 0,
});

    const [maze, setMaze] = useState(
        mazeOptions[0]
    );

    const [speed, setSpeed] = useState(
        speedOptions[2]
    );
    const [isRunning, setIsRunning] = useState(false);
    async function handleVisualize() {
        const startTime = performance.now();

    setIsRunning(true);

    try {
        const startNode = grid
            .flat()
            .find(
                (node) =>
                    node.type === NODE_TYPES.START
            );

        const endNode = grid
            .flat()
            .find(
                (node) =>
                    node.type === NODE_TYPES.END
            );

        const result = await visualize({

            algorithm,
            grid,
            startNode,
            endNode,
        });
        // Animate Visited Nodes
for (const node of result.visitedNodes) {

    if (
        node.type === NODE_TYPES.START ||
        node.type === NODE_TYPES.END
    ) {
        continue;
    }

    await sleep(
        ANIMATION_SPEED[speed.id]
    );

    updateGrid((prevGrid) => {

        const newGrid = cloneGrid(prevGrid);

        newGrid[node.row][node.col].type =
            NODE_TYPES.VISITED;

        return newGrid;
    });
}

// Animate Shortest Path
for (const node of result.shortestPath) {

    if (
        node.type === NODE_TYPES.START ||
        node.type === NODE_TYPES.END
    ) {
        continue;
    }

    await sleep(35);

    updateGrid((prevGrid) => {

        const newGrid = cloneGrid(prevGrid);

        newGrid[node.row][node.col].type =
            NODE_TYPES.PATH;

        return newGrid;
    });

}
    const endTime = performance.now();

setStats({
    algorithm: algorithm.label,
    visited: result.visitedNodes.length,
    path: result.shortestPath.length,
    time: Math.round(endTime - startTime),
});

        console.log(result);
    } finally {
        setIsRunning(false);
    }
}
function handleClearPath() {
    updateGrid((prevGrid) => clearGrid(prevGrid));
}
function handleClearWalls() {
    updateGrid((prevGrid) =>
        clearWalls(prevGrid)
    );
}
function handleResetGrid() {
    updateGrid(() => resetGrid());
}
function handleRandomMaze() {
    updateGrid((prevGrid) =>
        randomMaze(prevGrid)
    );
}
    return (
        <>
            <Navbar />
            <Legend />

            <Layout>
                <Sidebar
                    algorithm={algorithm}
                    setAlgorithm={setAlgorithm}
                    maze={maze}
                    setMaze={setMaze}
                    speed={speed}
                    setSpeed={setSpeed}
                    isRunning={isRunning}
                    onVisualize={handleVisualize}
                    onClearPath={handleClearPath}
                    onClearWalls={handleClearWalls}
                    onResetGrid={handleResetGrid}
                    onRandomMaze={handleRandomMaze}
                    stats ={stats}
                />

                <Grid
                    grid={grid}
                    drawWall={drawWall}
                    eraseWall={eraseWall}
                    isMousePressed={isMousePressed}
                    drawMode={drawMode}
                    handleMouseDown={handleMouseDown}
                    handleMouseUp={handleMouseUp}
                />
            </Layout>
        </>
    );
}

export default App;