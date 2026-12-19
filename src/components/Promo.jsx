export default function Promo() {
	return (
		<section
			aria-label="Bundle offer"
			style={{
				alignItems: "center",
				backgroundColor: "#f6eee8",
				color: "#1f1f1f",
				boxSizing: "border-box",
				display: "flex",
				height: "25vh",
				justifyContent: "center",
				padding: "1rem 2rem",
				textAlign: "center",
			}}
		>
			<div>
				<p style={{ margin: "0 0 0.4rem", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>
					Bundle offer
				</p>
				<h2 style={{ margin: "0 0 0.8rem", fontSize: "clamp(1.25rem, 3vw, 2rem)", fontWeight: 700 }}>
					Save 20% when you buy as a bundle
				</h2>
				<a href="#bundles" style={{ color: "inherit", fontWeight: 600 }}>
					Shop bundles
				</a>
			</div>
		</section>
	);
}
