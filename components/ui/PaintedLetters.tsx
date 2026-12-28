import React from "react";

// Blocky orange lettering with a cream shadow, set one tilted letter at a time.
// Each glyph is drawn in a 36 x 38 box and placed by its center.
const glyphs: Record<string, string> = {
  F: "M35 0H0V38M0 19H28",
  I: "M3 0H33M18 0V38M3 38H33",
  K: "M0 0V38M33 0L3 19L34 38",
  L: "M0 0V38H34",
  O: "M0 0H36V38H0Z",
  P: "M0 38V0H34V21H0",
  R: "M0 38V0H34V21H0M15 21L35 38",
  S: "M35 0H0V19H35V38H0",
  T: "M0 0H36M18 0V38",
};

export type PaintedLetter = [
  glyph: string,
  x: number,
  y: number,
  turn: number,
];

// Goes inside an <svg>, whose viewBox sets the scale
export const PaintedLetters = ({ letters }: { letters: PaintedLetter[] }) => (
  <g fill="none" strokeWidth="11" strokeLinecap="square">
    {["#f2cc8c", "#ec6a22"].map((color, layer) => (
      <g
        key={color}
        stroke={color}
        transform={layer === 0 ? "translate(5 8)" : undefined}
      >
        {letters.map(([glyph, x, y, turn], i) => (
          <path
            key={i}
            d={glyphs[glyph]}
            transform={`translate(${x} ${y}) rotate(${turn}) translate(-18 -19)`}
          />
        ))}
      </g>
    ))}
  </g>
);
