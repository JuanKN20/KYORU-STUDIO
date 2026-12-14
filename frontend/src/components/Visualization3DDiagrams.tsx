type Point = readonly [x: number, y: number];
type Surface = 'wire' | 'clay' | 'material';

const outline: readonly Point[] = [[0, 16], [16, 0], [109, 0], [126, 17], [126, 71], [109, 88], [16, 88], [0, 72]];
const inner = outline.map(([x, y]): Point => [63 + (x - 63) * .57, 44 + (y - 44) * .57]);
const front = [3, 4, 5];
const innerBack = [0, 1, 2, 7];
const next = (i: number) => (i + 1) % outline.length;

function project([x, y]: Point, z: number): Point {
  return [145 + (x - y) * .96, 102 + (x + y) * .48 - z];
}

const ring = (plan: readonly Point[], z: number) => plan.map((p) => project(p, z));
const points = (vertices: readonly Point[]) => vertices.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
const base = ring(outline, 0);
const top = ring(outline, 65);
const rim = ring(inner, 65);
const floor = ring(inner, 43);
const face = (upper: Point[], lower: Point[], i: number) => points([upper[i], upper[next(i)], lower[next(i)], lower[i]]);
const interpolate = ([x1, y1]: Point, [x2, y2]: Point, t: number): Point => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];

function FaceTexture({ flat = false }: { flat?: boolean }) {
  const position = (u: number, v: number): Point => flat
    ? [84 + u * 118, 125 + v * 20]
    : interpolate(interpolate(top[6], top[5], u), interpolate(base[6], base[5], u), v);

  return (
    <g className="kyoru-volume__uv-checks">
      {Array.from({ length: 6 }, (_, col) => {
        const u = col / 6, right = (col + 1) / 6, v = (col % 2) / 2;
        return <polygon key={col} points={points([position(u, v), position(right, v), position(right, v + .5), position(u, v + .5)])} />;
      })}
    </g>
  );
}

function ModuleGeometry({ surface, highlight = false }: { surface: Surface; highlight?: boolean }) {
  if (surface === 'wire') {
    return (
      <g className="kyoru-volume__wire">
        <polygon points={points(base)} className="kyoru-volume__hidden-edge" />
        <polygon points={points(floor)} className="kyoru-volume__hidden-edge" />
        {top.map((p, i) => <polyline key={i} points={points([base[i], p, rim[i], floor[i]])} />)}
        <polygon points={points(top)} />
        <polygon points={points(rim)} />
        {top.map((p, i) => <polyline key={i} points={points([p, rim[next(i)]])} className="kyoru-volume__mesh-edge" />)}
        {highlight && (
          <>
            <polygon points={face(top, base, 5)} className="kyoru-volume__mapped-face" />
            <FaceTexture />
          </>
        )}
        {top.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.4" />)}
      </g>
    );
  }

  return (
    <g className={`kyoru-volume__model kyoru-volume__model--${surface}`}>
      <polygon className="kyoru-volume__ground-shadow" points={points(base.map(([x, y]): Point => [x + 12, y + 6]))} />
      {front.map((i) => <polygon key={i} className={`kyoru-volume__outer kyoru-volume__outer--${i}`} points={face(top, base, i)} />)}
      <polygon className="kyoru-volume__recess" points={points(rim)} />
      <polygon className="kyoru-volume__floor" points={points(floor)} />
      {innerBack.map((i) => <polygon key={i} className="kyoru-volume__inner" points={face(rim, floor, i)} />)}
      {top.map((p, i) => <polygon key={i} className="kyoru-volume__rim" points={points([p, top[next(i)], rim[next(i)], rim[i]])} />)}
      <polygon className="kyoru-volume__silhouette" points={points(top)} />
      <polygon className="kyoru-volume__silhouette" points={points(rim)} />
      {surface === 'material' && (
        <g className="kyoru-volume__sheen">
          <polyline points={points([top[3], top[4], top[5], top[6]])} />
          <polyline points={points([rim[0], rim[1], rim[2]])} />
        </g>
      )}
    </g>
  );
}

const grid = [-12, 12, 36, 60, 84, 108, 132];

export function SpatialSpecimen({ surface }: { surface: Surface }) {
  return (
    <svg className="kyoru-volume__specimen" viewBox="0 15 320 204" aria-hidden="true" focusable="false">
      <g className="kyoru-volume__grid">
        {grid.map((n) => <polyline key={`x${n}`} points={points([project([n, -24], 0), project([n, 132], 0)])} />)}
        {grid.map((n) => <polyline key={`y${n}`} points={points([project([-24, n], 0), project([150, n], 0)])} />)}
      </g>
      <ModuleGeometry surface={surface} />
    </svg>
  );
}

export function TopologyDiagram() {
  return (
    <svg className="kyoru-volume__topology-map" viewBox="34 28 260 190" aria-hidden="true" focusable="false">
      <ModuleGeometry surface="wire" highlight />
    </svg>
  );
}

export function UVLayout() {
  return (
    <svg className="kyoru-volume__uv-map" viewBox="30 12 240 198" aria-hidden="true" focusable="false">
      <rect className="kyoru-volume__uv-domain" x="58" y="24" width="168" height="168" />
      <path className="kyoru-volume__uv-grid" d="M100 24v168m42-168v168m42-168v168M58 66h168M58 108h168M58 150h168" />
      <path className="kyoru-volume__uv-islands" d="M86 60 99 47h67l13 13v41l-13 12H99l-13-12ZM104 70l7-7h42l7 7v21l-7 6h-42l-7-6Z M84 155h30v17H84z M124 155h43v17h-43z M177 155h25v17h-25z" />
      <rect className="kyoru-volume__mapped-face" x="84" y="125" width="118" height="20" />
      <FaceTexture flat />
    </svg>
  );
}
