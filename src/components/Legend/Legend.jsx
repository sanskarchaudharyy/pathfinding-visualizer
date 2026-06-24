import "./Legend.css";

export default function Legend() {
    const items = [
        { label: "Start", className: "start" },
        { label: "Target", className: "end" },
        { label: "Wall", className: "wall" },
        { label: "Visited", className: "visited" },
        { label: "Path", className: "path" },
    ];

    return (
        <div className="legend">
            {items.map((item) => (
                <div
                    key={item.label}
                    className="legend__item"
                >
                    <div
                        className={`legend__box ${item.className}`}
                    />
                    <span>{item.label}</span>
                </div>
            ))}
        </div>
    );
}