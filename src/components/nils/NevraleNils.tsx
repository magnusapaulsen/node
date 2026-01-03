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
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const lastScrollY = useRef(window.scrollY);
  useEffect(() => {    
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY.current;
      lastScrollY.current = currentScrollY;
      
      // Simple position update based on scroll
      // SVG appears at top, hides as you scroll down
      if (currentScrollY === 0) {
        setTopPos("0vh"); // At top: fully visible
      } else if (delta > 0) {
        // Scrolling DOWN: hide SVG
        setTopPos("-100vh");
      } else {
        // Scrolling UP: show SVG gradually
        const visiblePercentage = Math.max(0, 100 - currentScrollY / 5);
        setTopPos(`-${100 - visiblePercentage}vh`);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call to set correct position
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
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
