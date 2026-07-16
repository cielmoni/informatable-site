type Node = {
  x: number;
  y: number;
  label: string;
  sub: string;
};

const nodes: Node[] = [
  { x: 430, y: 90, label: "Ulster", sub: "Kingston · New Paltz" },
  { x: 520, y: 190, label: "Dutchess", sub: "HQ · Hopewell Junction" },
  { x: 400, y: 260, label: "Orange", sub: "Newburgh · Middletown" },
  { x: 470, y: 330, label: "Putnam", sub: "Carmel · Brewster" },
  { x: 590, y: 320, label: "Westchester", sub: "White Plains · Yonkers" },
  { x: 610, y: 410, label: "Fairfield, CT", sub: "Stamford · Danbury" },
];

const HUB = { x: 520, y: 190 };

export default function CoverageMap() {
  return (
    <svg
      viewBox="0 0 700 480"
      className="w-full h-auto"
      role="img"
      aria-label="Network map showing Informatable's IT service coverage across Dutchess, Ulster, Orange, Putnam, and Westchester counties in New York, and Fairfield County, Connecticut."
    >
      {/* connections */}
      {nodes
        .filter((n) => n.label !== "Dutchess")
        .map((n, i) => (
          <line
            key={`line-${i}`}
            x1={HUB.x}
            y1={HUB.y}
            x2={n.x}
            y2={n.y}
            stroke="#2E6DA4"
            strokeWidth="1.5"
            strokeOpacity="0.35"
            strokeDasharray="4 5"
          />
        ))}

      {/* nodes */}
      {nodes.map((n, i) => {
        const isHub = n.label === "Dutchess";
        return (
          <g key={i}>
            <circle
              cx={n.x}
              cy={n.y}
              r={isHub ? 7 : 4}
              fill={isHub ? "#E8A33D" : "#2E6DA4"}
              className={isHub ? "node-pulse" : ""}
            />
            <text
              x={n.x + (isHub ? 14 : 10)}
              y={n.y - 6}
              fontFamily="var(--font-grotesk)"
              fontSize="15"
              fontWeight="600"
              fill="#1A3A5C"
            >
              {n.label}
            </text>
            <text
              x={n.x + (isHub ? 14 : 10)}
              y={n.y + 12}
              fontFamily="var(--font-plex-mono)"
              fontSize="10.5"
              fill="#5A6A7A"
            >
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
