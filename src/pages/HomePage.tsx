import { Link } from "react-router-dom";
import { allTactics } from "../data/tactics";
import TacticCard from "../components/tactic/TacticCard";

const SECTIONS = [
  {
    to: "/tactics/attack",
    label: "Attack",
    desc: "Aggressive tactics to break enemy lines",
    icon: "/icons/05_crossed_swords.png",
    image: "/cards/attack.png",
    titleColor: "#972d2d",
    imgBg: "#3d1515",
  },
  {
    to: "/tactics/tricky-attack",
    label: "Tricky Attacks",
    desc: "Feints, retreats, and psychological tricks",
    icon: "/icons/04_flower_mon.png",
    image: "/cards/tricky-attack.jpg",
    titleColor: "#972d2d",
    imgBg: "#3d1515",
  },
  {
    to: "/tactics/defence",
    label: "Defence",
    desc: "Hold ground and punish overextension",
    icon: "/icons/06_shield.png",
    image: "/cards/defense.jpg",
    titleColor: "#518e69",
    imgBg: "#162a1e",
  },
  {
    to: "/tactics/ambush",
    label: "Ambush",
    desc: "Strike from concealment and surprise",
    icon: "/icons/07_crossbow.png",
    image: "/cards/ambush.jpg",
    titleColor: "#c0a840",
    imgBg: "#252110",
  },
  {
    to: "/tactics/elite-combo",
    label: "Elite Combos",
    desc: "Advanced combinations for experienced commanders",
    icon: "/icons/09_three_soldiers.png",
    image: "/cards/elite-combo.jpg",
    titleColor: "#a080e0",
    imgBg: "#1e1830",
  },
  {
    to: "/tactics/pivot",
    label: "Pivot Tactics",
    desc: "Adapt and recover when plans fall apart",
    icon: null,
    image: "/cards/attack.png",
    titleColor: "#9a9080",
    imgBg: "#1e1c18",
  },
  {
    to: "/tactics/protect",
    label: "Protect",
    desc: "Keep vulnerable units alive and effective",
    icon: "/icons/06_shield.png",
    image: "/cards/protect.jpg",
    titleColor: "#518e69",
    imgBg: "#162a1e",
  },
  {
    to: "/tactics/gap-opening",
    label: "Gap Opening",
    desc: "Punch holes in enemy formations for exploitation",
    icon: null,
    image: "/cards/gap-opening.jpg",
    titleColor: "#972d2d",
    imgBg: "#3d1515",
  },
  {
    to: "/battles",
    label: "Historical Battles",
    desc: "Famous Sengoku engagements broken down",
    icon: "/icons/08_military_scroll.png",
    image: "/cards/historic-battle.png",
    titleColor: "#c09070",
    imgBg: "#1e1510",
  },
  {
    to: "/units",
    label: "Unit Matchups",
    desc: "Rock-paper-scissors reference for unit types",
    icon: null,
    image: "/cards/units.jpg",
    titleColor: "#9a9080",
    imgBg: "#1e1c18",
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
        className="hero-section"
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
            PLAN TODAY.
            <br />
            CONQUER TOMORROW.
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
            Learn, master and dominate the art of war in Total War. Tactics,
            formations and strategies from history's greatest battles.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link to="/tactics" className="btn-worn btn-worn-primary">
              {`EXPLORE TACTICS →`}
            </Link>
            <Link to="/battles" className="btn-worn btn-worn-secondary">
              Historical battles
            </Link>
          </div>
        </div>
      </div>

      {/* Section grid */}
      <div style={{ ...W, padding: "56px 24px" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            marginBottom: 42,
          }}
        >
          <h2
            style={{
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-text-primary)",
            }}
          >
            LEARN. ADAPT. OVERCOME.
          </h2>
          <p
            style={{
              fontSize: 12,
              color: "var(--color-text-secondary)",
              lineHeight: 1.7,
              maxWidth: 540,
              textAlign: "center",
            }}
          >
            Explore in-depth tactics and strategies to outmaneuver your enemy on
            any battlefield.
          </p>
        </div>
        <div
          className="section-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: 12,
          }}
        >
          {SECTIONS.map((s) => (
            <Link
              key={s.to}
              to={s.to}
              className="section-card"
              style={{
                display: "flex",
                flexDirection: "column",
                position: "relative",
                background: "black",
                border: "1px solid var(--color-border)",
                textDecoration: "none",
              }}
            >
              <div
                className="card-img"
                style={{
                  aspectRatio: "1 / 1",
                  background: s.imgBg,
                }}
              >
                {s.image && (
                  <img
                    src={s.image}
                    alt=""
                    aria-hidden="true"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                )}
              </div>
              {s.icon && (
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    zIndex: 2,
                    width: 85,
                    height: 85,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "50%",
                    overflow: "hidden",
                  }}
                >
                  <img
                    src={s.icon}
                    alt=""
                    aria-hidden="true"
                    style={{
                      width: 85,
                      height: 85,
                      objectFit: "contain",
                      background: "black",
                    }}
                  />
                </div>
              )}
              <div
                style={{
                  aspectRatio: "1 / 1",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "16px 16px 20px",
                  gap: 8,
                }}
                className="mt-18 sm:mt-0"
              >
                <div
                  style={{
                    fontSize: 24,
                    fontWeight: 700,
                    color: s.titleColor,
                    marginBottom: 6,
                    letterSpacing: "0.04em",
                    fontFamily: "var(--font-heading)",
                    textAlign: "center",
                    lineHeight: 1,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: "var(--color-text-secondary)",
                    opacity: 0.65,
                    lineHeight: 1.5,
                    textAlign: "center",
                  }}
                >
                  {s.desc}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured tactic */}
      {featured && (
        <div style={{ ...W, padding: "24px 56px", marginBottom: 56 }}>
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
