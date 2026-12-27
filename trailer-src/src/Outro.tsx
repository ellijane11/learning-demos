import React from "react";
import { Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INK, LESSONS } from "./lessons";
import { Paper, display } from "./parts";

// All ten pictures land on the page like stickers, then the closing question
const TILTS = [-6, 4, -3, 7, -5, 3, -7, 5, -2, 6];

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Paper>
      <div
        style={{
          position: "absolute",
          left: 90,
          right: 90,
          top: 70,
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: "26px 30px",
        }}
      >
        {LESSONS.map((L, i) => (
          <div
            key={L.slug}
            style={{
              background: "#fff",
              padding: 7,
              borderRadius: 8,
              boxShadow: "0 10px 22px rgba(24,33,74,.16)",
              rotate: `${TILTS[i]}deg`,
              opacity: interpolate(frame, [i * 3, i * 3 + 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(frame, [i * 3, i * 3 + 14], [1.8, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 13 }),
                output: "perceptual-scale",
              }),
            }}
          >
            <Img src={staticFile(`heroes/${L.slug}.png`)} style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block", borderRadius: 3 }} />
          </div>
        ))}
      </div>
      <Interactive.Div
        name="Closing line"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 92,
          textAlign: "center",
          fontFamily: display,
          fontSize: 112,
          color: INK,
          opacity: interpolate(frame, [36, 46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: interpolate(frame, [36, 54], ["0px 60px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.spring({ damping: 11 }),
          }),
        }}
      >
        Which one first?
      </Interactive.Div>
    </Paper>
  );
};
