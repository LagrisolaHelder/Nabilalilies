export default function Hero() {
  const heroImage = "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=2000&q=85";
  const heroImageTwo = "https://images.unsplash.com/photo-1508704019882-f9cf40e475b4?auto=format&fit=crop&w=2000&q=85";

  return (
    <>
      <style>{`
        @keyframes heroFadeIn {
          from { opacity: 0; transform: translateX(-16px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes heroImageOne {
          0%, 45% { opacity: 1; }
          55%, 100% { opacity: 0; }
        }
        @keyframes heroImageTwo {
          0%, 45% { opacity: 0; }
          55%, 100% { opacity: 1; }
        }
        .hero-content {
          position: relative;
          z-index: 1;
          animation: heroFadeIn 700ms ease-out both;
        }
        .hero-slide {
          position: absolute;
          inset: 0;
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
        }
        .hero-slide-one {
          animation: heroImageOne 10s ease-in-out infinite;
        }
        .hero-slide-two {
          animation: heroImageTwo 10s ease-in-out infinite;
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
          .hero-slide { animation: none; }
          .hero-slide-two { display: none; }
          .hero-cta { transition: none; }
        }
      `}</style>
      <section
        style={{
          position: "relative",
          minHeight: "640px",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "0 8vw",
          overflow: "hidden",
          background: "#fff",
          color: "#17130f",
        }}
      >
        <div
          className="hero-slide hero-slide-one"
          aria-hidden="true"
          style={{ backgroundImage: `linear-gradient(rgba(255,255,255,.35), rgba(255,255,255,.35)), url("${heroImage}")` }}
        />
        <div
          className="hero-slide hero-slide-two"
          aria-hidden="true"
          style={{ backgroundImage: `linear-gradient(rgba(255,255,255,.35), rgba(255,255,255,.35)), url("${heroImageTwo}")` }}
        />
        <div
          className="hero-content"
          style={{
            maxWidth: "620px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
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
