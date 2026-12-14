export type Cell = Readonly<{ x: number; y: number }>;
export type Direction = 'up' | 'left' | 'down' | 'right';
export type Outcome = 'ready' | 'moved' | 'wall' | 'edge' | 'complete';
export type PrototypeState = Readonly<{ cell: Cell; outcome: Outcome }>;

export const board = {
  width: 7,
  height: 5,
  start: { x: 0, y: 4 },
  goal: { x: 6, y: 0 },
  walls: [{ x: 1, y: 4 }, { x: 1, y: 3 }, { x: 3, y: 3 }, { x: 3, y: 2 },
    { x: 5, y: 2 }, { x: 5, y: 1 }, { x: 1, y: 1 }, { x: 4, y: 4 }],
} as const;

const offsets = {
  up: { x: 0, y: -1 }, left: { x: -1, y: 0 }, down: { x: 0, y: 1 }, right: { x: 1, y: 0 },
} satisfies Record<Direction, Cell>;

export const sameCell = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;
export const initialPrototype: PrototypeState = { cell: board.start, outcome: 'ready' };

export function movePiece(state: PrototypeState, direction: Direction): PrototypeState {
  if (state.outcome === 'complete') return state;
  const offset = offsets[direction];
  const cell = { x: state.cell.x + offset.x, y: state.cell.y + offset.y };
  if (cell.x < 0 || cell.x >= board.width || cell.y < 0 || cell.y >= board.height) return { cell: state.cell, outcome: 'edge' };
  if (board.walls.some(wall => sameCell(wall, cell))) return { cell: state.cell, outcome: 'wall' };
  return { cell, outcome: sameCell(cell, board.goal) ? 'complete' : 'moved' };
}
