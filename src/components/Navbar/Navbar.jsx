import "./Navbar.css";

function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar__container">
                <h1 className="navbar__title">
                    Pathfinding Visualizer
                </h1>

                <p className="navbar__subtitle">
                    Visualize BFS, DFS, Dijkstra & A*
                </p>
            </div>
        </header>
    );
}

export default Navbar;