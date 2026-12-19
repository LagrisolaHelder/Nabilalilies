export default function Hero() {
  return (
    <>
      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateX(-16px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .hero-content {
          animation: heroFadeIn 700ms ease-out both;
        }
        .hero-cta {
          transition: transform 200ms ease, background-color 200ms ease, color 200ms ease;
        }
        .hero-cta:hover {
          background-color: #d7aeb7 !important;
          color: #17130f !important;
          transform: translateY(-3px);
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-content { animation: none; }
          .hero-cta { transition: none; }
        }
      `}</style>
      <section
        style={{
          minHeight: "640px",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "0 8vw",
          background: "#fff",
          color: "#17130f",
        }}
      >
      <div className="hero-content" style={{ maxWidth: "620px" }}>
        <p
          style={{
            margin: "0 0 18px",
            fontSize: "12px",
            letterSpacing: ".22em",
            textTransform: "uppercase",
          }}
        >
          Shop for all lilies things
        </p>
        <h1
          style={{
            margin: "0 0 32px",
            fontSize: "clamp(58px, 8vw, 112px)",
            lineHeight: 0.95,
            fontWeight: 400,
            letterSpacing: "-.045em",
          }}
        >
          Lilies for every moment
        </h1>
        <a
          className="hero-cta"
          href="#shop"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            height: "52px",
            padding: "0 28px",
            background: "#17130f",
            color: "#fff",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: ".14em",
            textTransform: "uppercase",
          }}
        >
          Shop All
        </a>
      </div>
      </section>
    </>
  );
}
