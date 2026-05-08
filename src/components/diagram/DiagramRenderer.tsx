import type { DiagramConfig } from "../../data/types";
import TerrainLayer from "./TerrainLayer";
import ZoneLayer from "./ZoneLayer";
import UnitSquare from "./UnitSquare";
import ArrowLayer from "./ArrowLayer";

interface DiagramRendererProps {
  config: DiagramConfig;
  interactive?: boolean;
  highlightUnits?: string[];
  title?: string;
  description?: string;
}

export default function DiagramRenderer({
  config,
  interactive = false,
  highlightUnits,
  title = "Tactical formation diagram",
  description = "Top-down view of unit positions and movement arrows",
}: DiagramRendererProps) {
  const hasHighlight = highlightUnits && highlightUnits.length > 0;

  return (
    <svg
      role="img"
      viewBox={`0 0 ${config.width} ${config.height}`}
      width="100%"
      style={{ width: "100%", maxWidth: config.width, display: "block", margin: "0 auto" }}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <desc>{description}</desc>

      {/* Background */}
      <rect width={config.width} height={config.height} fill="white" />

      {/* Subtle grid */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="#2a2620"
            strokeWidth="0.5"
          />
        </pattern>
      </defs>
      <rect width={config.width} height={config.height} fill="url(#grid)" />

      {/* Terrain — bottom layer */}
      {config.terrain && config.terrain.length > 0 && (
        <TerrainLayer terrain={config.terrain} />
      )}

      {/* Zones */}
      {config.zones && config.zones.length > 0 && (
        <ZoneLayer zones={config.zones} />
      )}

      {/* Units */}
      {config.units.map((unit) => {
        const highlighted = hasHighlight
          ? highlightUnits!.includes(unit.id)
          : false;
        const dimmed = hasHighlight
          ? !highlightUnits!.includes(unit.id)
          : false;
        return (
          <UnitSquare
            key={unit.id}
            unit={unit}
            highlighted={highlighted}
            dimmed={dimmed}
            interactive={interactive}
          />
        );
      })}

      {/* Arrows — above units */}
      {config.arrows.length > 0 && <ArrowLayer arrows={config.arrows} />}

      {/* Floating labels — top layer */}
      {config.labels &&
        config.labels.map((lbl) => (
          <text
            key={lbl.id}
            x={lbl.x}
            y={lbl.y}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={lbl.fontSize ?? 12}
            fill="#9a9080"
            fontWeight="600"
            letterSpacing="0.08em"
            style={{ fontFamily: "system-ui, sans-serif", userSelect: "none" }}
          >
            {lbl.text}
          </text>
        ))}
    </svg>
  );
}
