export default function Hero() {
  return (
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
      <div style={{ maxWidth: "620px" }}>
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
  );
}
