import { useParams, Link } from "react-router-dom";
import { useTactic } from "../hooks/useTactic";
import { allTactics } from "../data/tactics";
import DiagramRenderer from "../components/diagram/DiagramRenderer";
import TacticMeta from "../components/tactic/TacticMeta";
import StepByStep from "../components/tactic/StepByStep";
import TacticCard from "../components/tactic/TacticCard";
import DifficultyDots from "../components/ui/DifficultyDots";
import Badge from "../components/ui/Badge";
import Breadcrumb from "../components/ui/Breadcrumb";

const W: React.CSSProperties = {
  maxWidth: 780,
  margin: "0 auto",
  padding: "0 24px",
};

const CATEGORY_LABELS: Record<string, string> = {
  attack: "Attack",
  "tricky-attack": "Tricky Attack",
  defence: "Defence",
  ambush: "Ambush",
  "elite-combo": "Elite Combo",
  pivot: "Pivot",
  protect: "Protect",
  "gap-opening": "Gap Opening",
};

export default function TacticPage() {
  const { id } = useParams<{ id: string }>();
  const tactic = useTactic(id);

  if (!tactic) {
    return (
      <div style={{ ...W, padding: "80px 24px", textAlign: "center" }}>
        <h1 style={{ color: "var(--color-text-primary)", marginBottom: 12 }}>
          Tactic not found
        </h1>
        <Link to="/" style={{ color: "var(--color-accent)" }}>
          ← Back to home
        </Link>
      </div>
    );
  }

  const related = tactic.relatedTactics
    .map((rid) => allTactics.find((t) => t.id === rid))
    .filter(Boolean) as typeof allTactics;

  return (
    <div style={{ padding: "32px 0 80px" }}>
      <div style={{ ...W }}>
        {/* Breadcrumb */}
        <div style={{ marginBottom: 24 }}>
          <Breadcrumb
            crumbs={[
              { label: "Home", to: "/" },
              { label: "Tactics", to: "/tactics" },
              {
                label: CATEGORY_LABELS[tactic.category] ?? tactic.category,
                to: `/tactics/${tactic.category}`,
              },
              { label: tactic.title },
            ]}
          />
        </div>

        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Badge category={tactic.category} />
            <DifficultyDots level={tactic.difficulty} />
            <span
              style={{
                fontSize: 12,
                color: "var(--color-text-tertiary)",
                marginLeft: 4,
              }}
            >
              {tactic.difficulty === 1
                ? "Beginner"
                : tactic.difficulty === 2
                  ? "Intermediate"
                  : "Expert"}
            </span>
          </div>
          <h1
            style={{
              fontSize: "clamp(26px, 4vw, 40px)",
              fontWeight: 700,
              color: "var(--color-text-primary)",
              marginBottom: 8,
            }}
          >
            {tactic.title}
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--color-text-secondary)",
              lineHeight: 1.6,
            }}
          >
            {tactic.subtitle}
          </p>
        </div>

        {/* Diagram */}
        <div
          className="tactic-diagram"
          style={{
            marginBottom: 48,
            overflow: "hidden",
            border: "1px solid var(--color-border)",
            background: "white",
          }}
        >
          <DiagramRenderer
            config={tactic.diagram}
            interactive
            title={tactic.title}
            description={tactic.subtitle}
          />
        </div>

        {/* Meta */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>Tactical analysis</SectionHeading>
          <TacticMeta tactic={tactic} />
        </section>

        {/* Step-by-step */}
        <section style={{ marginBottom: 56 }}>
          <SectionHeading>How to execute</SectionHeading>
          <StepByStep steps={tactic.steps} diagramConfig={tactic.diagram} />
        </section>

        {/* Related tactics */}
        {related.length > 0 && (
          <section>
            <SectionHeading>Related tactics</SectionHeading>
            <div style={{ display: "grid", gap: 10 }}>
              {related.map((t) => (
                <TacticCard key={t.id} tactic={t} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      style={{
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "var(--color-text-secondary)",
        marginBottom: 20,
        paddingBottom: 10,
        borderBottom: "1px solid var(--color-border)",
      }}
    >
      {children}
    </h2>
  );
}
