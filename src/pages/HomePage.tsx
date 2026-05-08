import { Link } from "react-router-dom";
import { allTactics } from "../data/tactics";
import TacticCard from "../components/tactic/TacticCard";

const SECTIONS = [
  {
    to: "/attack",
    label: "Attack",
    desc: "Aggressive tactics to break enemy lines",
    icon: "/icons/05_crossed_swords.png",
  },
  {
    to: "/tricky-attack",
    label: "Tricky Attacks",
    desc: "Feints, retreats, and psychological tricks",
    icon: "/icons/04_flower_mon.png",
  },
  {
    to: "/defence",
    label: "Defence",
    desc: "Hold ground and punish overextension",
    icon: "/icons/06_shield.png",
  },
  {
    to: "/ambush",
    label: "Ambush",
    desc: "Strike from concealment and surprise",
    icon: "/icons/07_crossbow.png",
  },
  {
    to: "/elite-combo",
    label: "Elite Combos",
    desc: "Advanced combinations for experienced commanders",
    icon: "/icons/09_three_soldiers.png",
  },
  {
    to: "/pivot",
    label: "Pivot Tactics",
    desc: "Adapt and recover when plans fall apart",
    icon: null,
  },
  {
    to: "/protect",
    label: "Protect",
    desc: "Keep vulnerable units alive and effective",
    icon: "/icons/06_shield.png",
  },
  {
    to: "/gap-opening",
    label: "Gap Opening",
    desc: "Punch holes in enemy formations for exploitation",
    icon: null,
  },
  {
    to: "/battles",
    label: "Historical Battles",
    desc: "Famous Sengoku engagements broken down",
    icon: "/icons/08_military_scroll.png",
  },
  {
    to: "/units",
    label: "Unit Matchups",
    desc: "Rock-paper-scissors reference for unit types",
    icon: null,
  },
];

const featured =
  allTactics.find((t) => t.id === "hammer-and-anvil") ?? allTactics[0];

const W = { maxWidth: 1100, margin: "0 auto", padding: "0 24px" } as const;

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <div
        style={{
          position: "relative",
          padding: "172px 24px",
          borderBottom: "1px solid var(--color-border)",
          overflow: "hidden",
        }}
      >
        <img
          src="/hero/banner.png"
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.85,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to right, var(--color-background) 0%, transparent 100%)",
          }}
        />
        <div style={{ position: "relative", ...W }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
              marginBottom: 20,
            }}
          >
            Total War: Shogun 2 — Tactical Reference
          </div>
          <h1
            style={{
              fontSize: "clamp(32px, 5vw, 56px)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: 20,
              color: "var(--color-text-primary)",
            }}
          >
            Command your army.
            <br />
            Master the battlefield.
          </h1>
          <p
            style={{
              fontSize: 17,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              maxWidth: 540,
              marginBottom: 32,
            }}
          >
            Visual tactical diagrams, step-by-step breakdowns, and historical
            battle analysis. Not a wiki — a commander's handbook.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link
              to="/attack"
              style={{
                padding: "12px 24px",
                background: "var(--color-attack)",
                color: "#e8e0d0",
                borderRadius: 6,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
              }}
            >
              Browse tactics
            </Link>
            <Link
              to="/battles"
              style={{
                padding: "12px 24px",
                background: "var(--color-surface-raised)",
                color: "var(--color-text-primary)",
                borderRadius: 6,
                fontWeight: 600,
                fontSize: 14,
                textDecoration: "none",
                border: "1px solid var(--color-border)",
              }}
            >
              Historical battles
            </Link>
          </div>
        </div>
      </div>

      {/* Section grid */}
      <div style={{ ...W, padding: "56px 24px" }}>
        <h2
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--color-text-secondary)",
            marginBottom: 20,
          }}
        >
          Sections
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 12,
          }}
        >
          {SECTIONS.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              style={{
                display: "block",
                padding: "16px 18px",
                background: "var(--color-surface)",
                border: "1px solid var(--color-border)",
                borderRadius: 8,
                textDecoration: "none",
                transition: "border-color 150ms",
              }}
            >
              {s.icon && (
                <img
                  src={s.icon}
                  alt=""
                  aria-hidden="true"
                  style={{
                    width: 32,
                    height: 32,
                    objectFit: "contain",
                    marginBottom: 10,
                    opacity: 0.85,
                  }}
                />
              )}
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "var(--color-text-primary)",
                  marginBottom: 4,
                }}
              >
                {s.label}
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "var(--color-text-secondary)",
                  lineHeight: 1.5,
                }}
              >
                {s.desc}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured tactic */}
      {featured && (
        <div style={{ ...W, padding: "0 24px 56px" }}>
          <h2
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-text-secondary)",
              marginBottom: 20,
            }}
          >
            Featured tactic
          </h2>
          <TacticCard tactic={featured} variant="featured" />
        </div>
      )}
    </div>
  );
}
