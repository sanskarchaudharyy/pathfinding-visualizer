import { useState } from "react";

export function useMouse() {
    const [isMousePressed, setIsMousePressed] = useState(false);
    const [drawMode, setDrawMode] = useState(null);

    function handleMouseDown(mode) {
        setIsMousePressed(true);
        setDrawMode(mode);
    }

    function handleMouseUp() {
        setIsMousePressed(false);
        setDrawMode(null);
    }

    return {
        isMousePressed,
        drawMode,
        handleMouseDown,
        handleMouseUp,
    };
}