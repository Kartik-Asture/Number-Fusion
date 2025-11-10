import { v4 as uuidv4 } from "uuid";
import { Grid, CellData, LevelConfig } from "../game/types";

/**
 * Generates the initial game grid.
 */
export function generateGrid(level: LevelConfig): Grid {
  const grid: Grid = [];

  for (let r = 0; r < level.rows; r++) {
    const row: CellData[] = [];

    for (let c = 0; c < level.cols; c++) {
      // ✅ Always fill each cell with a number (no empty cells)
      const value =
        level.numbers[Math.floor(Math.random() * level.numbers.length)];

      row.push({
        id: uuidv4(),
        value,
        matched: false,
        locked: false,
        x: c, // column index
        y: r, // row index
      });
    }

    grid.push(row);
  }

  // ✅ Randomly lock some cells if enabled
  if (level.lockedCells) {
    for (let i = 0; i < 3; i++) {
      const r = Math.floor(Math.random() * level.rows);
      const c = Math.floor(Math.random() * level.cols);
      if (grid[r][c].value !== null) grid[r][c].locked = true;
    }
  }

  return grid;
}

/**
 * Adds a new row at the bottom of the grid.
 */
export function addRow(grid: Grid, level: LevelConfig): Grid {
  const newRowIndex = grid.length;

  // ✅ Fully filled row (no nulls)
  const newRow: CellData[] = Array.from({ length: level.cols }).map((_, c) => ({
    id: uuidv4(),
    value: level.numbers[Math.floor(Math.random() * level.numbers.length)],
    matched: false,
    locked: false,
    x: c,
    y: newRowIndex,
  }));

  const newGrid = [...grid, newRow];

  // ✅ Keep grid size reasonable
  if (newGrid.length > level.rows + 5) newGrid.shift();

  return newGrid;
}

/**
 * Checks if two cells can be matched.
 */
export function canMatch(a: CellData, b: CellData): boolean {
  if (!a.value || !b.value) return false;
  if (a.matched || b.matched) return false;
  if (a.locked || b.locked) return false;

  // ✅ Either exact match or sum equals 10
  return a.value === b.value || a.value + b.value === 10;
}
