import React from 'react';

export default function ShopNow() {
	return (
		<section
			aria-label="Shop the collection"
			className="relative isolate flex w-full aspect-[4/1] items-center justify-center overflow-hidden bg-cover bg-center p-[clamp(24px,6vw,40px)] box-border text-white font-[Arial,sans-serif]"
			style={{
				backgroundImage:
					"linear-gradient(0deg, rgba(0, 0, 0, 0.72), rgba(0, 0, 0, 0.04) 75%), url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85')",
			}}
		>
			<div>
				<p className="mb-[10px] text-xs uppercase tracking-[0.2em]">
					The new season
				</p>
				<h2 className="mb-3 text-[clamp(30px,8vw,48px)] leading-[1.05]">
					Find your next favorite.
				</h2>
				<p className="mb-6 text-[15px] leading-[1.5]">
					Fresh styles, made for wherever the day takes you.
				</p>
				<a
					href="#shop"
					className="inline-block bg-white px-[22px] py-[13px] text-xs font-bold uppercase tracking-[0.12em] text-[#171717] no-underline"
				>
					Shop now
				</a>
			</div>
		</section>
	);
}
