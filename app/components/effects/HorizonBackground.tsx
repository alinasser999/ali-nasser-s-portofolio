"use client";

/** Fixed full-viewport background — pure editorial black. */
export function HorizonBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{ background: "#e9e7e2" }}
    />
  );
}
