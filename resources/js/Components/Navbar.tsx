import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { url } = usePage();

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: 'About', href: '/about' },
    ];

    return (
        <header className="sticky top-4 z-50 mx-auto w-full max-w-fit px-4">
            <nav className="flex h-12 items-center gap-1 rounded-full border border-[#262626] bg-[#141414]/80 px-2 shadow-lg shadow-black/40 backdrop-blur-xl">
                {navItems.map((item) => {
                    const isActive =
                        item.href === '/'
                            ? url === '/'
                            : url.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                                isActive
                                    ? 'bg-[#FFFFFF] text-[#0A0A0A]'
                                    : 'text-[#A1A1AA] hover:bg-[#262626]/60 hover:text-[#F5F5F5]'
                            }`}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}
