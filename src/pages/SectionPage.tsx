import { useParams } from "react-router-dom";
import { getTacticsByCategory } from "../data/tactics";
import type { TacticCategory } from "../data/types";
import TacticCard from "../components/tactic/TacticCard";
import FilterBar from "../components/tactic/FilterBar";
import { useFilter } from "../hooks/useFilter";
import { CATEGORY_ICONS } from "../lib/categoryIcons";
import Breadcrumb from "../components/ui/Breadcrumb";

const SECTION_META: Record<string, { title: string; description: string }> = {
  attack: {
    title: "Attack Tactics",
    description:
      "Aggressive formations and manoeuvres designed to break the enemy line, encircle their force, or destroy their morale through decisive action.",
  },
  "tricky-attack": {
    title: "Tricky Attacks",
    description:
      "Feints, false retreats, and psychological stratagems. These tactics exploit the enemy's reactions and assumptions.",
  },
  defence: {
    title: "Defence Tactics",
    description:
      "Formations that use terrain, unit positioning, and patience to absorb enemy attacks and counterattack from strength.",
  },
  ambush: {
    title: "Ambush Tactics",
    description:
      "Strike from concealment. These tactics require setup, patience, and precise timing — but deliver crushing, often battle-ending blows.",
  },
  "elite-combo": {
    title: "Elite Combos",
    description:
      "Advanced combinations for experienced commanders. Requires precise timing, elite units, and the ability to manage multiple moving parts simultaneously.",
  },
  pivot: {
    title: "Pivot Tactics",
    description:
      "When the plan falls apart, these tactics help you adapt, reposition, and find a path to victory from a difficult position.",
  },
  protect: {
    title: "Protect Tactics",
    description:
      "Keep your vulnerable units — archers, artillery, general — alive and effective throughout the battle.",
  },
  "gap-opening": {
    title: "Gap Opening",
    description:
      "Punch a hole in the enemy line for your strike units to exploit. Speed and timing are everything.",
  },
};

const DIFFICULTY_FILTERS = [
  { id: "diff-1", label: "Beginner", value: "1" },
  { id: "diff-2", label: "Intermediate", value: "2" },
  { id: "diff-3", label: "Expert", value: "3" },
];

export default function SectionPage() {
  const { category } = useParams<{ category: string }>();
  const tactics = getTacticsByCategory(category as TacticCategory);
  const meta = SECTION_META[category ?? ""] ?? {
    title: category ?? "Tactics",
    description: "",
  };

  const { filtered, activeDifficulties, setActiveDifficulties } =
    useFilter(tactics);
  const icon = CATEGORY_ICONS[category as TacticCategory];

  return (
    <div
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: "40px 24px",
        minHeight: "80dvh",
      }}
    >
      {/* Breadcrumb */}
      <div style={{ marginBottom: 24 }}>
        <Breadcrumb
          crumbs={[
            { label: "Home", to: "/" },
            { label: "Tactics", to: "/tactics" },
            { label: meta.title },
          ]}
        />
      </div>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            marginBottom: 10,
          }}
        >
          {icon && (
            <img
              src={icon}
              alt=""
              aria-hidden="true"
              style={{
                width: 48,
                height: 48,
                objectFit: "contain",
                opacity: 0.9,
              }}
            />
          )}
          <h1
            style={{
              fontSize: "clamp(24px, 3vw, 36px)",
              fontWeight: 700,
              color: "var(--color-text-primary)",
              margin: 0,
            }}
          >
            {meta.title}
          </h1>
        </div>
        <p
          style={{
            fontSize: 15,
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
            maxWidth: 600,
            marginBottom: 20,
          }}
        >
          {meta.description}
        </p>
        <div style={{ fontSize: 13, color: "var(--color-text-tertiary)" }}>
          {tactics.length} tactic{tactics.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Filter bar */}
      <div style={{ marginBottom: 28 }}>
        <FilterBar
          filters={DIFFICULTY_FILTERS}
          active={activeDifficulties}
          onChange={setActiveDifficulties}
        />
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {filtered.map((t) => (
            <TacticCard key={t.id} tactic={t} variant="grid" />
          ))}
        </div>
      ) : (
        <div
          style={{
            textAlign: "center",
            padding: "60px 0",
            color: "var(--color-text-secondary)",
          }}
        >
          <div style={{ fontSize: 16, marginBottom: 8 }}>
            No tactics match these filters.
          </div>
          <div style={{ fontSize: 14, color: "var(--color-text-tertiary)" }}>
            Try clearing the filters to see all tactics in this section.
          </div>
        </div>
      )}
    </div>
  );
}
