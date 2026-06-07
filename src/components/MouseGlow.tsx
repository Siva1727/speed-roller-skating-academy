"use client";

import { useEffect, useState } from "react";

export default function MouseGlow() {
  const [pos, setPos] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener(
      "mousemove",
      move
    );

    return () =>
      window.removeEventListener(
        "mousemove",
        move
      );
  }, []);

  return (
    <div
      className="
      fixed
      pointer-events-none
      z-0
      w-96
      h-96
      rounded-full
      bg-cyan-500/10
      blur-[120px]
      "
      style={{
        left: pos.x - 200,
        top: pos.y - 200,
      }}
    />
  );
}