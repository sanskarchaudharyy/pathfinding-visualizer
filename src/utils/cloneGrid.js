/**
 * Creates a deep copy of the grid.
 *
 * @param {Array} grid
 * @returns {Array}
 */

export function cloneGrid(grid) {
    return grid.map((row) =>
        row.map((node) => ({
            ...node,
        }))
    );
}