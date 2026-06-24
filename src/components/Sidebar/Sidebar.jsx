import "./Sidebar.css";

import Button from "../Button/Button";
import Dropdown from "../Dropdown/Dropdown";

import { algorithmOptions } from "@/constants/algorithms";
import { mazeOptions } from "@/constants/maze";
import { speedOptions } from "@/constants/speeds";

function Sidebar({
    algorithm,
    setAlgorithm,

    maze,
    setMaze,

    speed,
    setSpeed,
    isRunning,

    onVisualize,
    onClearPath,
    onClearWalls,
    onResetGrid,
    onRandomMaze,
    stats,
}) {
    return (
        <aside className="sidebar">
            <h2 className="sidebar__title">
                Controls
            </h2>

            <div className="sidebar__section">
                <label>Algorithm</label>

                <Dropdown
                    options={algorithmOptions}
                    value={algorithm}
                    onChange={setAlgorithm}
                />
            </div>

            <div className="sidebar__section">
                <label>Maze</label>

                <Dropdown
                    options={mazeOptions}
                    value={maze}
                    onChange={setMaze}
                />
            </div>

            <div className="sidebar__section">
                <label>Speed</label>

                <Dropdown
                    options={speedOptions}
                    value={speed}
                    onChange={setSpeed}
                />
            </div>

            <div className="sidebar__buttons">
                <Button onClick={onVisualize}>
                    Visualize
                </Button>

                <Button
    variant="secondary"
    onClick={onClearPath}
    disabled={isRunning}
>
    Clear Path
</Button>

                <Button
    variant="secondary"
    onClick={onClearWalls}
    disabled={isRunning}
>
    Clear Walls
</Button>

                <Button
    variant="danger"
    onClick={onResetGrid}
    disabled={isRunning}
>
    Reset Grid
</Button>
<Button
    variant="secondary"
    onClick={onRandomMaze}
    disabled={isRunning}
>
    Generate Random Maze
</Button>
<div className="sidebar__stats">

    <h3>Statistics</h3>

    <div className="stat">
        <span>Algorithm</span>
        <strong>{stats.algorithm}</strong>
    </div>

    <div className="stat">
        <span>Visited</span>
        <strong>{stats.visited}</strong>
    </div>

    <div className="stat">
        <span>Path Length</span>
        <strong>{stats.path}</strong>
    </div>

    <div className="stat">
        <span>Time</span>
        <strong>{stats.time} ms</strong>
    </div>

</div>
            </div>
        </aside>
    );
}

export default Sidebar;