'use client'

const blueColor = "#3BD8FB"
const nilsSize = { width: "400", height: "400" }
import { useEffect, useRef, useState } from "react"
// Hexagon corner coordinates
const hexagonPoints = [
  { x: 50, y: 5, label: "Home", link: "/" },      // Top
  { x: 95, y: 27.5, label: "About", link: "/about" },   // Top-right
  { x: 95, y: 72.5, label: "Projects", link: "/projects" },   // Bottom-right
  { x: 50, y: 95, label: "Contact", link: "/contact" },     // Bottom
  { x: 5, y: 72.5, label: "chatbot", link: "/chatbot" },    // Bottom-left
  { x: 5, y: 27.5, label: "Team", link: "/team" },    // Top-left
];

function getAngle(point1: { x: number, y: number }, point2: { x: number, y: number }): number {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.atan2(dy, dx);
}

const polygonPointsString = hexagonPoints.map(p => `${p.x},${p.y}`).join(' ');
const mid = { x: 50, y: 50 }

function Hexagon() {
  const [topPos, setTopPos] = useState("-100vh"); // Start hidden above
  const accumulatedDelta = useRef(0);
  const isAtTop = useRef(true);
  const isCapturing = useRef(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  useEffect(() => {

    const handleWheel = (e) => {
      const delta = e.deltaY;

      // Calculate where SVG WOULD be
      const potentialNewDelta = accumulatedDelta.current + delta * 0.1;

      // Are we within the "capture zone"? (-100vh to 0vh)
      const isInCaptureZone = potentialNewDelta > -100 && potentialNewDelta < 0;

      if (isInCaptureZone) {
        // 1. PREVENT main page scroll
        e.preventDefault();
        e.stopPropagation();

        // 2. Update SVG position instead
        if (delta > 0) {
          accumulatedDelta.current = Math.min(accumulatedDelta.current + delta * 0.1, 0);
        } else if (delta < 0) {
          accumulatedDelta.current = Math.max(accumulatedDelta.current + delta * 0.1, -100);
        }

        setTopPos(`${accumulatedDelta.current}vh`);
        isCapturing.current = true;
      } else {
        // Outside capture zone: allow normal scroll
        isCapturing.current = false;

        // Optional: Snap to boundary when leaving zone
        if (potentialNewDelta >= 0) {
          accumulatedDelta.current = 0; // Snap to fully visible
          setTopPos("0vh");
        } else if (potentialNewDelta <= -100) {
          accumulatedDelta.current = -100; // Snap to fully hidden
          setTopPos("-100vh");
        }
      }
    };

    // Also prevent touch scrolling (for mobile)
    const handleTouchMove = (e) => {
      if (isCapturing.current) {
        e.preventDefault(); // Prevent page scroll when capturing navbar
      }
    };

    // Add listeners with { passive: false } to allow preventDefault()
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <svg
      width="400"
      height="400"
      viewBox="-40 -40 180 180"
      style={{
        top: topPos,
        height: "100vh",
        width: "100vw",
        position: "fixed",
        transition: "top 0.2s ease-out",
      }}
    >      {/* Much larger SVG and viewBox */}
      {/* Hexagon */}
      <polygon
        points={polygonPointsString}
        fill="white"
        stroke="black"
        strokeWidth="2"
      />
      {/* Circles, Lines, and Text at each corner */}
      {
        hexagonPoints.map((point, index) => {
          const angle = getAngle(mid, point);
          const lineLength = 25;
          const textDistance = 40; // Even more distance
          const endX = point.x + Math.cos(angle) * lineLength;
          const endY = point.y + Math.sin(angle) * lineLength;
          const textX = point.x + Math.cos(angle) * textDistance;
          const textY = point.y + Math.sin(angle) * textDistance;
          const isHovered = hoveredIndex === index;
          const opacity = isHovered ? 1 : 0.5;
          return (
            <g
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ cursor: 'pointer' }}
              onClick={() => window.location.href = point.link}
            >
              <circle
                cx={point.x}
                cy={point.y}
                r="3"
                fill={blueColor}
                stroke="black"
                strokeWidth="1"
              />
              <line
                x1={point.x}
                y1={point.y}
                x2={endX}
                y2={endY}
                stroke={blueColor}
                strokeWidth="1"
                opacity={opacity}
                style={{ transition: 'opacity 0.3s' }}
              />
              <text
                x={textX}
                y={textY}
                fill={blueColor}
                fontSize="7"
                textAnchor="middle"
                dominantBaseline="middle"
                opacity={opacity}
                style={{
                  transition: 'opacity 0.3s',
                  userSelect: 'none',
                  fontWeight: 'bold'
                }}
              >
                {point.label}
              </text>
            </g>
          );
        })
      }
    </svg >
  );
} export default function NevraleNils() {
  return (
    <Hexagon />
  );
}
