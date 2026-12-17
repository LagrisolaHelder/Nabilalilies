import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import '../global.css';

const navigation = [
	{ label: 'Shop All', href: '/shop' },
	{ label: 'Bundles', href: '/shop/bundles' },
	{ label: 'Hair Clips', href: '/shop/hair-clips' },
	{ label: 'Keychains', href: '/shop/keychains' },
];

export default function Navbar() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="sticky top-0 z-50 w-full border-b border-[#eaeaea] bg-white">
			<nav
				className="relative mx-auto box-border flex min-h-[68px] max-w-[1200px] items-center justify-between gap-6 px-4 md:min-h-[76px] md:px-6"
				aria-label="Main navigation"
			>
			

				<div
					className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col items-start gap-5 border-b border-[#eaeaea] bg-white px-6 py-5 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:p-0`}
				>
					{navigation.map(({ label, href }) => (
						<a
							key={label}
							className="text-[15px] text-[#222] no-underline transition-colors hover:text-[#777]"
							href={href}
							onClick={() => setMenuOpen(false)}
						>
							{label}
						</a>
					))}
				</div>
	<a className="block" href="/" aria-label="Home">
					<span id="logo" className="text-2xl font-bold text-[#222]">Nabilalilie's</span>
				</a>
				<div className="flex items-center gap-4">
					<button
						className="inline-flex items-center justify-center border-0 bg-transparent p-[5px] text-[#222] cursor-pointer"
						type="button"
						aria-label="Search"
					>
						<Search size={20} aria-hidden="true" />
					</button>
					<button
						className="inline-flex items-center justify-center border-0 bg-transparent p-[5px] text-[#222] cursor-pointer"
						type="button"
						aria-label="Shopping bag"
					>
						<ShoppingBag size={20} aria-hidden="true" />
					</button>
					<button
						className="inline-flex items-center justify-center border-0 bg-transparent p-[5px] text-[#222] cursor-pointer md:hidden"
						type="button"
						aria-label={menuOpen ? 'Close menu' : 'Open menu'}
						aria-expanded={menuOpen}
						onClick={() => setMenuOpen((open) => !open)}
					>
						{menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
					</button>
				</div>
			</nav>
		</header>
	);
}
