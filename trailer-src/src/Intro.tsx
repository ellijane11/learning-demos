import React from "react";
import { Easing, Interactive, interpolate, useCurrentFrame } from "remotion";
import { INK } from "./lessons";
import { Paper, Tape, body, display } from "./parts";

const WORDS = ["Ten", "big", "questions."];

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <Paper>
      <div style={{ position: "absolute", left: 110, top: 190, right: 110 }}>
        <Tape
          width={190}
          style={{
            left: -30,
            top: -34,
            rotate: "-6deg",
            scale: interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.2, 1.4, 0.4, 1) }),
          }}
        />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0 34px", fontFamily: display, fontSize: 150, lineHeight: 1.05, color: INK }}>
          {WORDS.map((w, i) => (
            <Interactive.Span
              key={w}
              name={`Word ${w}`}
              style={{
                display: "inline-block",
                opacity: interpolate(frame, [6 + i * 7, 12 + i * 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                translate: interpolate(frame, [6 + i * 7, 22 + i * 7], ["0px 90px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 11 }),
                }),
                rotate: interpolate(frame, [6 + i * 7, 22 + i * 7], [`${i % 2 ? 8 : -8}deg`, "0deg"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.spring({ damping: 11 }),
                }),
              }}
            >
              {w}
            </Interactive.Span>
          ))}
        </div>
        <Interactive.Div
          name="Subline"
          style={{
            marginTop: 34,
            fontFamily: body,
            fontWeight: 700,
            fontSize: 54,
            color: INK,
            opacity: interpolate(frame, [32, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [32, 46], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          Pick one and find out for yourself.
        </Interactive.Div>
      </div>
    </Paper>
  );
};
