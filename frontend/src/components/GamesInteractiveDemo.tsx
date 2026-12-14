import { useId, useState, type KeyboardEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { gamesInteractiveCopy } from '../data/gamesInteractiveCopy';
import { board, initialPrototype, movePiece, type Cell, type Direction } from '../data/gamesInteractiveRules';
import type { Locale } from '../data/locales';

const unit = 40;
const cells = Array.from({ length: board.width * board.height }, (_, i) => ({ x: i % board.width, y: Math.floor(i / board.width) }));
const moves = [['up', ArrowUp], ['left', ArrowLeft], ['down', ArrowDown], ['right', ArrowRight]] as const;
const describeCell = (template: string, cell: Cell) => template.replace('{row}', String(cell.y + 1)).replace('{col}', String(cell.x + 1));

function arrowDirection(key: string): Direction | undefined {
  switch (key) {
    case 'ArrowUp': return 'up';
    case 'ArrowLeft': return 'left';
    case 'ArrowDown': return 'down';
    case 'ArrowRight': return 'right';
  }
}

export default function GamesInteractiveDemo({ locale }: { locale: Locale }) {
  const t = gamesInteractiveCopy[locale];
  const [state, setState] = useState(initialPrototype);
  const hatch = useId();
  const complete = state.outcome === 'complete';
  const move = (direction: Direction) => setState(previous => movePiece(previous, direction));
  const location = describeCell(t.location, state.cell);
  const status = `${t.outcomes[state.outcome]} ${location}`;

  function handleBoardKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const direction = arrowDirection(event.key);
    if (!direction) return;
    event.preventDefault();
    if (!event.repeat) move(direction);
  }

  return (
    <div className="kyoru-games__demo" data-outcome={state.outcome}>
      <div>
        <div
          id="games-board" className="kyoru-games__board" role="group" tabIndex={0} aria-label={t.boardLabel}
          aria-describedby="games-demo-instructions games-demo-status" onKeyDown={handleBoardKey}
        >
          <svg aria-hidden="true" focusable="false" viewBox={`0 0 ${board.width * unit} ${board.height * unit}`}>
            <defs>
              <pattern id={hatch} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" x2="0" y1="0" y2="5" className="kyoru-games__hatch" />
              </pattern>
            </defs>
            {cells.map(({ x, y }) => <rect key={`${x}-${y}`} x={x * unit} y={y * unit} width={unit} height={unit} className="kyoru-games__tile" />)}
            {board.walls.map(({ x, y }) => <g key={`${x}-${y}`}>
              <rect x={x * unit + 2} y={y * unit + 2} width="36" height="36" className="kyoru-games__wall" />
              <rect x={x * unit + 2} y={y * unit + 2} width="36" height="36" fill={`url(#${hatch})`} />
            </g>)}
            <g transform={`translate(${board.start.x * unit + 20} ${board.start.y * unit + 20})`}>
              <path d="M-14-7v-7h7m14 0h7v7m0 14v7h-7m-14 0h-7v-7" className="kyoru-games__start" />
            </g>
            <g transform={`translate(${board.goal.x * unit + 20} ${board.goal.y * unit + 20})`}>
              <path d="M0-14 14 0 0 14-14 0Z" className="kyoru-games__goal" />
              {complete && <path d="m-5 0 3 3 7-7" className="kyoru-games__check" />}
            </g>
            {!complete && <g transform={`translate(${state.cell.x * unit + 20} ${state.cell.y * unit + 20})`}>
              <path d="M0-10 10 0 0 10-10 0Z" className="kyoru-games__piece" />
            </g>}
          </svg>
        </div>
        <ul className="kyoru-games__legend" role="list">
          {t.legend.map((label, i) => <li key={label}><span data-key={i} aria-hidden="true" />{label}</li>)}
        </ul>
      </div>
      <div className="kyoru-games__interaction">
        <p id="games-demo-instructions">{t.instructions}</p>
        <div role="group" aria-label={t.controls} className="kyoru-games__directions">
          {moves.map(([direction, Icon]) => <button key={direction} id={`games-move-${direction}`} type="button"
            aria-label={t.directions[direction]} aria-disabled={complete || undefined} onClick={() => move(direction)}>
            <Icon aria-hidden="true" />
          </button>)}
        </div>
        <button id="games-reset" className="kyoru-games__reset" type="button" onClick={() => setState(initialPrototype)}>
          <RotateCcw aria-hidden="true" />{t.reset}
        </button>
        <p id="games-demo-status" className="kyoru-games__status" role="status" aria-atomic="true">{status}</p>
        <details className="kyoru-games__board-description">
          <summary id="games-board-description">{t.readBoard}</summary>
          <p>{describeCell(t.goalLocation, board.goal)}</p>
          <p>{t.wallList} {board.walls.map(cell => describeCell(t.location, cell)).join(' ')}</p>
        </details>
      </div>
    </div>
  );
}

export function SystemsMap() {
  // A thematic system map, not a second playable board or a solution to the prototype.
  const tiles = [[1, 3], [2, 3], [3, 3], [3, 2], [3, 1], [4, 1], [5, 1], [5, 0], [6, 0], [7, 0], [8, 0],
    [4, 2], [5, 2], [5, 3], [6, 3], [7, 3], [7, 2], [8, 2], [9, 2], [3, 4], [4, 4], [5, 4], [6, 4], [9, 3], [10, 3], [10, 2]];
  const corners = '0,0 42,-21 84,0 42,21';
  return (
    <svg className="kyoru-games__map" aria-hidden="true" focusable="false" viewBox="8 49 500 218">
      <g transform="translate(97 15) scale(.83)">
        {tiles.map(([x, y], i) => <polygon key={`${x}-${y}`} points={corners} transform={`translate(${(x-y)*42} ${(x+y)*21})`}
          className={i < 11 ? 'kyoru-games__map-route' : 'kyoru-games__map-tile'} />)}
        <path className="kyoru-games__map-path" d="M-42 84 42 126 126 84 210 126 252 105 378 168" />
        <circle className="kyoru-games__map-node" cx="-42" cy="84" r="6" />
        <rect className="kyoru-games__map-node" x="120" y="78" width="12" height="12" transform="rotate(45 126 84)" />
        <path className="kyoru-games__map-node kyoru-games__map-node--goal" d="m378 156 12 12-12 12-12-12Z" />
      </g>
    </svg>
  );
}
