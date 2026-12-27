import React from "react";
import { Easing, Img, Interactive, interpolate, staticFile, useCurrentFrame } from "remotion";
import { INK, LESSONS } from "./lessons";
import { Paper, Tape, body, display } from "./parts";

export type QuestionProps = { index: number };

// One lesson: its picture is taped onto the page while its question writes itself out word by word
export const QuestionScene: React.FC<QuestionProps> = ({ index }) => {
  const frame = useCurrentFrame();
  const L = LESSONS[index];
  const flip = index % 2 === 1;
  const words = L.question.split(" ");
  const size = L.question.length > 56 ? 56 : L.question.length > 44 ? 62 : 72;
  const tilt = flip ? 3 : -3;

  return (
    <Paper>
      <div
        style={{
          position: "absolute",
          inset: "0 90px",
          display: "flex",
          flexDirection: flip ? "row-reverse" : "row",
          alignItems: "center",
          gap: 60,
        }}
      >
        <Interactive.Div
          name="Photo"
          style={{
            position: "relative",
            flex: "none",
            width: 560,
            height: 420,
            padding: 14,
            background: "#fff",
            borderRadius: 10,
            boxShadow: "0 18px 40px rgba(24,33,74,.18), 0 3px 0 rgba(24,33,74,.08)",
            rotate: interpolate(frame, [0, 26], [`${tilt * 4}deg`, `${tilt}deg`], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 12 }),
            }),
            translate: interpolate(frame, [0, 26], [flip ? "260px 40px" : "-260px 40px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.spring({ damping: 14 }),
            }),
            scale: interpolate(frame, [0, 84], [1, 1.04], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <Img src={staticFile(`heroes/${L.slug}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 4, display: "block" }} />
          <Tape width={140} style={{ left: 210, top: -20, rotate: `${-tilt}deg` }} />
        </Interactive.Div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <Interactive.Div
            name="Subject"
            style={{
              display: "inline-block",
              padding: "8px 22px",
              borderRadius: 999,
              background: L.color,
              color: "#fff",
              fontFamily: body,
              fontWeight: 700,
              fontSize: 30,
              scale: interpolate(frame, [10, 22], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.2, 1.6, 0.4, 1),
              }),
            }}
          >
            {L.subject}, ages {L.ages}
          </Interactive.Div>
          <div style={{ marginTop: 22, fontFamily: display, fontSize: size, lineHeight: 1.08, color: INK }}>
            {words.map((w, i) => {
              const at = 16 + i * 2.6;
              return (
                <span
                  key={i}
                  style={{
                    display: "inline-block",
                    marginRight: "0.24em",
                    opacity: interpolate(frame, [at, at + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                    translate: interpolate(frame, [at, at + 12], ["0px 30px", "0px 0px"], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: Easing.spring({ damping: 12 }),
                    }),
                  }}
                >
                  {w}
                </span>
              );
            })}
          </div>
          <Interactive.Div
            name="Title"
            style={{
              marginTop: 26,
              fontFamily: body,
              fontWeight: 700,
              fontSize: 32,
              color: L.color,
              opacity: interpolate(frame, [44, 54], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            {L.title}
          </Interactive.Div>
        </div>
      </div>
    </Paper>
  );
};
