import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadDisplay } from "@remotion/google-fonts/Grandstander";
import { loadFont as loadBody } from "@remotion/google-fonts/Lexend";
import { GRID, PAPER, TAPE } from "./lessons";

export const display = loadDisplay("normal", { weights: ["800"], subsets: ["latin"] }).fontFamily;
export const body = loadBody("normal", { weights: ["600", "700"], subsets: ["latin"] }).fontFamily;

// Squared exercise-book paper, the same as the landing page background
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: PAPER,
      backgroundImage: `linear-gradient(${GRID} 2px, transparent 2px), linear-gradient(90deg, ${GRID} 2px, transparent 2px)`,
      backgroundSize: "40px 40px",
      backgroundPosition: "-1px -1px",
    }}
  >
    {children}
  </AbsoluteFill>
);

// A strip of yellow tape, slightly see-through with torn ends
export const Tape: React.FC<{ width?: number; style?: React.CSSProperties }> = ({ width = 150, style }) => (
  <div
    style={{
      position: "absolute",
      width,
      height: 42,
      background: TAPE,
      opacity: 0.88,
      clipPath: "polygon(3% 0, 97% 4%, 100% 50%, 96% 100%, 2% 96%, 0 50%)",
      boxShadow: "0 2px 0 rgba(0,0,0,.06)",
      ...style,
    }}
  />
);
