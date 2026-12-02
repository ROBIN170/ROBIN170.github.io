import React, { useRef, useState } from "react";

export default function TiltCard({ children, className = "", style = {}, accentColor = "#38bdf8" }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("perspective(900px) rotateX(0deg) rotateY(0deg)");
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * 9;
    const rotateX = (0.5 - relY) * 9;

    setTransform(`perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`);
    setSpot({ x: relX * 100, y: relY * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)");
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card-wrapper ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform,
        "--spot-x": `${spot.x}%`,
        "--spot-y": `${spot.y}%`,
        "--spot-opacity": spot.active ? 1 : 0,
        "--card-accent": accentColor
      }}
    >
      <div className="tilt-spotlight" aria-hidden="true" />
      {children}
    </div>
  );
}
