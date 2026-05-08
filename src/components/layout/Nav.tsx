import { Link, useLocation } from "react-router-dom";

const TACTIC_PREFIXES = [
  "/tactics",
  "/attack",
  "/tricky-attack",
  "/defence",
  "/ambush",
  "/elite-combo",
  "/pivot",
  "/protect",
  "/gap-opening",
  "/tactic/",
];

const NAV_LINKS = [
  { to: "/", label: "Home", exact: true },
  { to: "/tactics", label: "Tactics", matchPrefixes: TACTIC_PREFIXES },
  { to: "/basic-knowledge", label: "Basics", exact: false },
  { to: "/battles", label: "Historical Battles", exact: false },
];

const COMING_SOON = [{ label: "Community" }];

function navLinkStyle(isActive: boolean): React.CSSProperties {
  return {
    padding: "6px 12px",
    paddingBottom: 4,
    fontSize: 13,
    fontWeight: isActive ? 600 : 500,
    textDecoration: "none",
    color: isActive
      ? "var(--color-text-primary)"
      : "var(--color-text-secondary)",
    background: "transparent",
    borderTop: "none",
    borderLeft: "none",
    borderRight: "none",
    borderBottom: `2px solid ${isActive ? "var(--color-attack)" : "transparent"}`,
    transition: "color 150ms ease-out, border-color 150ms ease-out",
    cursor: "pointer",
  };
}

export default function Nav() {
  const { pathname } = useLocation();

  function isActive(link: (typeof NAV_LINKS)[0]) {
    if (link.matchPrefixes)
      return link.matchPrefixes.some((p) => pathname.startsWith(p));
    if (link.exact) return pathname === link.to;
    return pathname.startsWith(link.to);
  }

  return (
    <header
      style={{
        background: "black",
        borderBottom: "1px solid var(--color-border)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        className="nav-inner"
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "6px 24px",
          display: "flex",
          alignItems: "center",
          gap: "clamp(32px, 8vw, 120px)",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontWeight: 700,
            fontSize: 16,
            letterSpacing: "0.06em",
            color: "var(--color-accent)",
            textDecoration: "none",
            flexShrink: 0,
            fontFamily: "var(--font-heading)",
          }}
        >
          <img
            src="/icons/01_laurel_knight.png"
            alt=""
            aria-hidden="true"
            className="nav-logo-icon"
            style={{ width: 64, height: 64, objectFit: "contain" }}
          />
          <div className="nav-logo-text flex flex-col justify-center items-center gap-y-1">
            <div className="flex justify-center items-center uppercase text-[#cccccc] leading-none">
              Total War
            </div>
            <div
              className="leading-none"
              style={{ color: "var(--color-attack)" }}
            >
              TACTICS
            </div>
          </div>
        </Link>

        <nav style={{ display: "flex", gap: 4, alignItems: "center" }}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="nav-link"
              style={navLinkStyle(isActive(link))}
            >
              {link.label}
            </Link>
          ))}

          {COMING_SOON.map((item) => (
            <span
              key={item.label}
              title="Coming soon"
              className="nav-link nav-coming-soon"
              style={{
                ...navLinkStyle(false),
                opacity: 0.35,
                cursor: "default",
              }}
            >
              {item.label}
            </span>
          ))}
        </nav>
      </div>
    </header>
  );
}
