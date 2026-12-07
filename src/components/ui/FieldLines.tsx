"use client";
import { useId, useRef } from "react";
import { useInView } from "framer-motion";

export type Motif = "contour" | "lattice" | "orbits" | "channels" | "wave" | "constellation" | "interference";

// Each drawing tiles vertically inside a clipped margin, independent of the content height.
const ridges = Array.from(
  { length: 13 },
  (_, i) =>
    `M -60 ${21 + i * 10} C 12 ${152 + i * 7}, 80 ${-14 + i * 10}, 121 ${62 + i * 9} S 183 ${258 + i * 8}, 288 ${154 + i * 8}`,
);
const channels = Array.from(
  { length: 9 },
  (_, i) =>
    `M -22 ${204 + i * 8} H ${52 + i * 6} L ${121 + i * 6} ${135 + i * 8} V ${106 + i * 3} L ${173 + i * 5} ${54 + i * 3} H 270`,
);
const dots = Array.from({ length: 13 }, (_, x) =>
  Array.from({ length: 11 }, (_, y) => {
    const intensity = (1 + Math.sin(x * 0.54 + y * 0.42)) / 2;
    return (
      <circle
        key={x + "-" + y}
        cx={x * 20 + 3}
        cy={y * 16 + 51 + 10 * Math.sin(x / 3)}
        r={0.6 + intensity * 2.45}
      />
    );
  }),
);
function Drawing({ motif }: { motif: Motif }) {
  if (motif === "lattice") return <g className="edge-raster">{dots}</g>;
  if (motif === "constellation") {
    const layers = [[96, 153, 212], [77, 123, 174, 227], [106, 153, 203], [126, 181]];
    return (
      <g className="edge-raster">
        {layers.map((ys, col) => ys.map((y, row) => {
          const x = 12 + 72 * col;
          return <g key={col + "-" + row}>
            {layers[col + 1]?.map((nextY, j) => Math.abs(nextY - y) < 73 && (
              <path key={j} d={`M${x} ${y} L${x + 72} ${nextY}`} />
            ))}
            <circle cx={x} cy={y} r={3} />
          </g>;
        }))}
      </g>
    );
  }
  if (motif === "wave" || motif === "interference") {
    const ripple = motif === "interference";
    return <g>{Array.from({ length: 13 }, (_, i) => {
      const points = Array.from({ length: 73 }, (_, j) => {
        const x = j * 4 - 24;
        const y = 150 + (i - 6) * 5 + (ripple
          ? Math.sin(x / 25 + i * 0.22) * Math.cos(x / 88) * 48
          : Math.sin(x / 65 + i * 0.17) * (20 + x * 0.17));
        return `${j ? "L" : "M"}${x} ${y.toFixed(1)}`;
      });
      return <path key={i} d={points.join(" ")} />;
    })}</g>;
  }
  if (motif === "orbits")
    return (
      <g transform="rotate(-34 120 150)">
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx="120" cy="150" rx={137 - i * 3} ry={17 + i * 7} />
        ))}
        <ellipse
          cx="120"
          cy="150"
          rx="125"
          ry="45"
          pathLength="100"
          className="edge-pulse"
        />
      </g>
    );
  const paths = motif === "contour" ? ridges : channels;
  return (
    <g>
      {paths.map((d, i) => (
        <path d={d} key={i} />
      ))}
      <path d={paths[4]} pathLength="100" className="edge-pulse" />
    </g>
  );
}

function Margin({ motif, side, banner }: { motif: Motif; side: "left" | "right"; banner:boolean }) {
  const id = useId();
  return (
    <div className={"field-margin field-" + side} data-motif={motif}>
      {banner ? (
        <svg
          className="field-plate"
          viewBox="0 0 240 320"
          preserveAspectRatio="xMidYMid slice"
          focusable="false"
        >
          <g className="edge-drawing">
            <Drawing motif={motif} />
          </g>
        </svg>
      ) : (
        <svg width="100%" height="100%" focusable="false" aria-hidden="true">
          <defs>
            <pattern
              id={id}
              width="100%"
              height={side === "right" ? 360 : 460}
              y={side === "right" ? -32 : -74}
              patternUnits="userSpaceOnUse"
              viewBox="0 0 240 320"
              preserveAspectRatio="none"
            >
              <g className="edge-drawing">
                <Drawing motif={motif} />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${id})`} />
        </svg>
      )}
    </div>
  );
}
export function FieldLines({
  tone = "dark",
  pattern = "mesh",
  bannerMotif,
}: {
  tone?: "light" | "dark";
  pattern?: "mesh" | "traces";
  bannerMotif?: Motif;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "30px" });
  const pair: [Motif, Motif] =
    tone === "dark" ? ["channels", "orbits"] : ["contour", "lattice"];
  if (pattern === "traces") pair.reverse();
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-running={visible}
      className={`algorithm-field field-${tone}`}
    >
      {!bannerMotif && <Margin banner={false} side="left" motif={pair[0]} />}
      <Margin banner={!!bannerMotif} side="right" motif={bannerMotif ?? pair[1]} />
    </div>
  );
}
