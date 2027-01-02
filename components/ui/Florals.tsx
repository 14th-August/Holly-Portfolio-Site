/* Thin line-drawn flowers for the bridal background. Everything is built from
   three shapes (a ruffled petal, a smooth petal and a leaf), drawn in
   `--floral` and filled with the page colour so nearer petals cover the ones
   behind. Purely decorative: hidden from screen readers and never clickable.
   Position and size come from `className`. */

type Point = [x: number, y: number];

const RUFFLED =
  "M0 0C-30 -14 -54 -52 -42 -82C-36 -98 -20 -92 -11 -101C-3 -93 8 -105 19 -98C38 -100 52 -66 38 -36C28 -16 12 -6 0 0Z";
const SMOOTH =
  "M0 0C-34 -10 -58 -46 -44 -76C-34 -98 -8 -104 10 -98C40 -94 54 -62 42 -34C32 -14 14 -4 0 0Z";
const LEAF = "M0 0C22 -30 68 -32 100 0C68 30 22 28 0 0Z";
const LEAF_VEIN = "M0 0C30 -3 56 -3 84 0";
const ROUND_LEAF = "M0 0C10 -6 16 -40 52 -40C84 -40 96 -16 94 2C92 26 74 42 50 40C18 38 12 8 0 0Z";

/* Rounded so the server and the browser always write the same numbers */
const round = (n: number) => Math.round(n * 10) / 10;

/* A ring of petals; the small wobble keeps it from looking stamped */
function Ring({ shape, count, size, turn }: { shape: string; count: number; size: number; turn: number }) {
  return Array.from({ length: count }, (_, i) => {
    const wobble = [0, 7, -5, 4, -8, 3, -3][i % 7];
    const angle = round(turn + (360 / count) * i + wobble);
    const scale = Math.round(size * (1 + wobble / 90) * 10) / 1000;
    return <path key={i} d={shape} transform={`rotate(${angle}) scale(${scale})`} />;
  });
}

function Peony({ at: [x, y], size, turn = 0 }: { at: Point; size: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size / 100})`}>
      <Ring shape={RUFFLED} count={7} size={100} turn={0} />
      <Ring shape={RUFFLED} count={6} size={76} turn={24} />
      <Ring shape={RUFFLED} count={5} size={54} turn={8} />
      <Ring shape={RUFFLED} count={4} size={33} turn={40} />
      <Ring shape={SMOOTH} count={3} size={17} turn={10} />
    </g>
  );
}

/* Petals wrapped around a spiral heart */
function Rose({ at: [x, y], size, turn = 0 }: { at: Point; size: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${size / 100})`}>
      <Ring shape={SMOOTH} count={5} size={100} turn={0} />
      <Ring shape={SMOOTH} count={5} size={74} turn={36} />
      <circle r="41" />
      <path d="M-41 2C-30 -26 8 -38 34 -22M41 4C34 30 0 44 -28 29M-28 29C-34 6 -14 -20 12 -19C30 -16 32 8 18 19C4 28 -15 20 -14 4C-12 -8 4 -12 10 -3C13 5 5 11 -1 7" />
    </g>
  );
}

/* A curved stem with leaves on alternate sides, shrinking towards the tip. One
   `bend` gives a simple arc; adding `bendBack` makes an S-curve. `kind` swaps the
   pointed leaves for round ones in pairs, or for berries on short stalks.
   `loose` varies the spacing, angle and size of the leaves so they look grown
   rather than measured. */
function Stem({ kind = "leaf", from, bend, bendBack, to, leaves, size, start = 0.2, loose = false }: { loose?: boolean; kind?: "leaf" | "round" | "berry"; from: Point; bend: Point; bendBack?: Point; to: Point; leaves: number; size: number; start?: number }) {
  // A simple arc is the same curve with both handles two thirds of the way to its bend
  const towards = (a: Point, b: Point): Point => [a[0] + ((b[0] - a[0]) * 2) / 3, a[1] + ((b[1] - a[1]) * 2) / 3];
  const c1 = bendBack ? bend : towards(from, bend);
  const c2 = bendBack ?? towards(to, bend);
  const along = (t: number, axis: 0 | 1) =>
    (1 - t) ** 3 * from[axis] + 3 * (1 - t) ** 2 * t * c1[axis] + 3 * (1 - t) * t ** 2 * c2[axis] + t ** 3 * to[axis];
  const slope = (t: number, axis: 0 | 1) =>
    (1 - t) ** 2 * (c1[axis] - from[axis]) + 2 * (1 - t) * t * (c2[axis] - c1[axis]) + t ** 2 * (to[axis] - c2[axis]);
  return (
    <g>
      <path d={`M${from}C${c1.map(round)} ${c2.map(round)} ${to}`} fill="none" />
      {Array.from({ length: leaves }, (_, i) => {
        const last = i === leaves - 1;
        const vary = loose && !last ? [0.5, -0.9, 0.8, -0.3, 1, -0.7][i % 6] : 0;
        const t = start + ((1 - start) * (i + vary * 0.22)) / (leaves - 1);
        const sides = last ? [0] : kind === "round" ? [-1, 1] : [i % 2 ? 1 : -1];
        const heading = (Math.atan2(slope(t, 1), slope(t, 0)) * 180) / Math.PI;
        const scale = Math.round(size * (1 - 0.45 * t) * (1 + vary * 0.16)) / 100;
        return sides.map((side) => (
          <g
            key={`${i}${side}`}
            transform={`translate(${round(along(t, 0))} ${round(along(t, 1))}) rotate(${round(heading + side * ((kind === "round" ? 62 : 48) + vary * 13))}) scale(${scale})`}
          >
            {kind === "berry" ? (
              <>
                <path d="M0 0C24 -8 44 -6 62 0" fill="none" />
                <circle cx="80" r="19" />
              </>
            ) : (
              <>
                <path d={kind === "round" ? ROUND_LEAF : LEAF} />
                <path d={LEAF_VEIN} fill="none" />
              </>
            )}
          </g>
        ));
      })}
    </g>
  );
}

function Drawing({ viewBox, flip, className, children }: { viewBox: string; flip?: boolean; className: string; children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      className={`pointer-events-none absolute -z-10 fill-background stroke-floral [stroke-linejoin:round] [stroke-linecap:round] [&_*]:[vector-effect:non-scaling-stroke] ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      {children}
    </svg>
  );
}

/* Large spray growing in from the right edge; `flip` for the left edge */
export function FloralSpray({ flip, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <Drawing viewBox="0 -18 300 562" flip={flip} className={className}>
      <Stem from={[250, 230]} bend={[170, 130]} to={[150, 22]} leaves={8} size={62} start={0.3} />
      <Stem from={[270, 220]} bend={[250, 110]} to={[262, 20]} leaves={6} size={56} start={0.4} />
      <Stem from={[240, 290]} bend={[120, 270]} to={[38, 190]} leaves={7} size={54} start={0.42} />
      <Stem from={[230, 330]} bend={[190, 430]} to={[90, 478]} leaves={8} size={60} start={0.3} />
      <Stem from={[260, 340]} bend={[270, 430]} to={[222, 508]} leaves={6} size={54} start={0.4} />
      <Peony at={[232, 232]} size={92} turn={-14} />
      <Rose at={[178, 338]} size={56} turn={20} />
      <Rose at={[272, 348]} size={46} turn={-30} />
    </Drawing>
  );
}

/* Small sprig growing up from the bottom right corner; `flip` for the left */
export function FloralSprig({ flip, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <Drawing viewBox="0 -14 240 314" flip={flip} className={className}>
      <Stem from={[200, 230]} bend={[190, 110]} to={[128, 20]} leaves={8} size={54} start={0.3} />
      <Stem from={[200, 240]} bend={[120, 215]} to={[30, 232]} leaves={7} size={48} start={0.35} />
      <Stem from={[215, 220]} bend={[228, 140]} to={[214, 70]} leaves={5} size={44} start={0.45} />
      <Rose at={[192, 232]} size={60} turn={12} />
    </Drawing>
  );
}

/* Blooms spilling out of the top right corner, with one stem trailing along the
   top edge and others down the side */
export function FloralTopRight({ className = "" }: { className?: string }) {
  return (
    <Drawing viewBox="0 0 380 420" className={`right-0 top-0 ${className}`}>
      <Stem kind="round" from={[250, 28]} bend={[190, 66]} bendBack={[110, 4]} to={[32, 38]} leaves={8} size={32} start={0.12} />
      <Stem kind="berry" from={[330, 110]} bend={[300, 180]} to={[282, 268]} leaves={8} size={34} start={0.3} />
      <Stem from={[350, 160]} bend={[320, 250]} bendBack={[376, 310]} to={[326, 404]} leaves={9} size={42} start={0.2} />
      <Rose at={[262, 24]} size={36} turn={24} />
      <Rose at={[354, 142]} size={48} turn={-18} />
      <Peony at={[350, 36]} size={84} turn={10} />
    </Drawing>
  );
}

/* Blooms spilling out of the bottom left corner: a large rose this time, a round
   leaved stem climbing the side and a pointed one sweeping along the bottom */
export function FloralBottomLeft({ className = "" }: { className?: string }) {
  return (
    <Drawing viewBox="0 0 380 420" className={`bottom-0 left-0 ${className}`}>
      <Stem kind="round" from={[36, 280]} bend={[8, 190]} bendBack={[92, 120]} to={[48, 24]} leaves={9} size={40} start={0.2} />
      <Stem kind="berry" from={[70, 290]} bend={[104, 220]} to={[104, 130]} leaves={8} size={34} start={0.25} />
      <Stem from={[170, 392]} bend={[230, 350]} bendBack={[290, 420]} to={[350, 368]} leaves={9} size={40} start={0.2} />
      <Stem kind="berry" from={[130, 350]} bend={[190, 308]} to={[268, 322]} leaves={7} size={32} start={0.4} />
      <Peony at={[156, 394]} size={52} turn={-20} />
      <Rose at={[28, 266]} size={42} turn={30} />
      <Rose at={[46, 372]} size={90} turn={-8} />
    </Drawing>
  );
}

/* Footer corner: a rose in the bottom right (drawn for the left and flipped) with
   short, loosely curved stems, kept low and narrow to clear the Instagram icon */
export function FloralFooter({ className = "" }: { className?: string }) {
  return (
    <Drawing flip viewBox="0 0 240 220" className={`bottom-0 right-0 ${className}`}>
      <Stem loose from={[10, 165]} bend={[2, 138]} bendBack={[24, 122]} to={[13, 92]} leaves={6} size={27} start={0.1} />
      <Stem loose kind="berry" from={[20, 170]} bend={[25, 148]} to={[27, 122]} leaves={5} size={17} start={0.35} />
      {/* Arches over the Instagram icon; on tablets there is no room for it */}
      <g className="md:max-lg:hidden">
        <Stem loose from={[36, 166]} bend={[36, 118]} bendBack={[58, 102]} to={[88, 107]} leaves={6} size={23} start={0.42} />
      </g>
      <Stem loose from={[66, 211]} bend={[96, 196]} bendBack={[116, 216]} to={[146, 203]} leaves={6} size={25} start={0.2} />
      <Rose at={[66, 212]} size={24} turn={40} />
      <Rose at={[8, 158]} size={22} turn={-20} />
      <Rose at={[12, 204]} size={50} turn={12} />
    </Drawing>
  );
}

/* Header corner: a rose in the top left with three short stems fanning out: one
   over the logo, one under it and one down the edge. Drawn at the header's own
   size, 74px tall, so it keeps clear of the lettering. Only shows on desktop, on pages with the bridal background. */
export function FloralCorner() {
  return (
    <Drawing
      viewBox="0 0 160 74"
      className="left-0 top-0 hidden h-[74px] w-[160px] lg:in-[body:has(.bridal-paper)]:block"
    >
      <Stem from={[28, 12]} bend={[54, -6]} bendBack={[84, 22]} to={[124, 7]} leaves={8} size={15} start={0.24} />
      <Stem from={[18, 42]} bend={[28, 74]} bendBack={[74, 58]} to={[108, 67]} leaves={8} size={15} start={0.34} />
      <Stem from={[6, 44]} bend={[2, 56]} bendBack={[13, 55]} to={[11, 63]} leaves={4} size={13} start={0.35} />
      <Rose at={[9, 20]} size={31} turn={14} />
    </Drawing>
  );
}
