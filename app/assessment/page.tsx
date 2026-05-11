





"use client";

import React, { useEffect, useState } from "react";

export default function AssessmentPage() {

  const [size, setSize] = useState(100);

  useEffect(() => {
    const updateSize = () => {
      if (window.innerWidth < 500) {
        setSize(65);
      } else if (window.innerWidth < 768) {
        setSize(95);
      } else {
        setSize(105);
      }
    };

    updateSize();

    window.addEventListener("resize", updateSize);

    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const D = size;

  const R = D / 2;

  const GAP = D * 0.16;

  const OV = D * 0.4;

  const cx = D * 2.2;

  const spread = D + GAP;

  const lx = cx - spread / 2;

  const rx = cx + spread / 2;

  const row2y = D * 1.2;

  const midY = row2y + D - OV;

  const row3y = midY + D - OV;

  const row1y = row2y - D - 8;

  const row4y = row3y + D + 8;

  const wingGap = 8;

  const wingLx = lx - D - wingGap;

  const wingRx = rx + D + wingGap;

  const CIRCLES = [
    { id: 1, x: cx, y: row1y },

    { id: 2, x: lx, y: row2y },
    { id: 3, x: rx, y: row2y },

    { id: 4, x: cx, y: midY },

    { id: 5, x: lx, y: row3y },
    { id: 6, x: rx, y: row3y },

    { id: 7, x: wingLx, y: midY },
    { id: 8, x: wingRx, y: midY },

    { id: 9, x: cx, y: row4y },
  ];

  const allX = CIRCLES.map((c) => c.x);

  const allY = CIRCLES.map((c) => c.y);

  const minX = Math.min(...allX) - R;

  const minY = Math.min(...allY) - R;

  const W = Math.max(...allX) + R - minX;

  const H = Math.max(...allY) + R - minY;

  const [activeCircles, setActiveCircles] = useState<number[]>([]);

  const [clickOrder, setClickOrder] = useState<number[]>([]);

  const [reversing, setReversing] = useState(false);

  const handleClick = (id: number) => {
    if (activeCircles.includes(id) || reversing) return;

    setActiveCircles((prev) => [...prev, id]);

    setClickOrder((prev) => [...prev, id]);
  };

  useEffect(() => {
    if (activeCircles.length === CIRCLES.length) {

      const timeout = setTimeout(() => {

        setReversing(true);

        const reversed = [...clickOrder].reverse();

        reversed.forEach((id, index) => {
          setTimeout(() => {

            setActiveCircles((prev) =>
              prev.filter((c) => c !== id)
            );

            if (index === reversed.length - 1) {
              setClickOrder([]);

              setReversing(false);
            }

          }, index * 420);
        });

      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [activeCircles, clickOrder, CIRCLES.length]);

  return (
    <div style={styles.container}>

      <div
        style={{
          position: "relative",
          width: W,
          height: H,
        }}
      >
        {CIRCLES.map((circle) => (
          <Circle
            key={circle.id}
            id={circle.id}
            x={circle.x - minX - R}
            y={circle.y - minY - R}
            size={D}
            active={activeCircles.includes(circle.id)}
            onClick={handleClick}
          />
        ))}
      </div>

      <p style={styles.hint}>
        {reversing
          ? "reversing..."
          : activeCircles.length === 0
          ? "tap any circle"
          : `${activeCircles.length} / ${CIRCLES.length} tapped`}
      </p>

    </div>
  );
}

type CircleProps = {
  id: number;
  x: number;
  y: number;
  size: number;
  active: boolean;
  onClick: (id: number) => void;
};

function Circle({
  id,
  x,
  y,
  size,
  active,
  onClick,
}: CircleProps) {
  return (
    <div
      onClick={() => onClick(id)}
      style={{
        position: "absolute",

        left: x,
        top: y,

        width: size,
        height: size,

        borderRadius: "50%",

        border: "1px solid rgba(255,255,255,0.65)",

        background: active
          ? "#67e7"
          : "transparent",

        borderColor: active
          ? "#67e8f9"
          : "rgba(255,255,255,0.65)",

        cursor: "pointer",

        transition:
          "background 0.25s, border-color 0.25s",
      }}
    />
  );
}

const styles = {
  container: {
    minHeight: "100vh",

    display: "flex",

    flexDirection: "column" as const,

    alignItems: "center",

    justifyContent: "center",

    background: "#0f172a",

    overflow: "hidden",

    padding: "20px",
  },

  hint: {
    marginTop: 20,

    fontSize: 13,

    color: "rgba(255,255,255,0.35)",

    letterSpacing: "0.03em",

    textAlign: "center" as const,
  },
};