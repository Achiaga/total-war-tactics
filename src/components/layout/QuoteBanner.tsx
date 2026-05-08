export default function QuoteBanner() {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        minHeight: 260,
      }}
    >
      <img
        src="/footer/footer.png"
        alt=""
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "bottom",
        }}
      />
      {/* Dark overlay so the quote is always legible */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(18, 15, 10, 0.65)",
        }}
      />

      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 260,
          padding: "48px 24px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            width: 40,
            height: 2,
            background: "var(--color-accent)",
            marginBottom: 24,
            opacity: 0.7,
          }}
        />
        <blockquote style={{ margin: "72px 0" }}>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(20px, 3vw, 30px)",
              fontStyle: "italic",
              fontWeight: 400,
              lineHeight: 1,
              color: "var(--color-text-primary)",
              letterSpacing: "0.02em",
            }}
          >
            "The supreme art of war is to subdue the enemy without fighting."
          </p>
          <footer
            style={{
              marginTop: 16,
              fontSize: 13,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--color-accent)",
            }}
          >
            — Sun Tzu
          </footer>
        </blockquote>
        <div
          style={{
            width: 40,
            height: 2,
            background: "var(--color-accent)",
            marginTop: 24,
            opacity: 0.7,
          }}
        />
      </div>
    </div>
  );
}
