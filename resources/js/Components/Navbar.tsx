import { Link, usePage } from '@inertiajs/react';

export default function Navbar() {
    const { url } = usePage();

    const navItems = [
        { label: 'Home', href: '/' },
        { label: 'Projects', href: '/projects' },
        { label: 'About', href: '/about' },
    ];

    return (
        <header className="sticky top-0 z-40 border-b border-[#262626] bg-[#0A0A0A]/80 backdrop-blur-md">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                <Link
                    href="/"
                    className="text-sm font-semibold tracking-tight text-[#F5F5F5] transition-colors hover:text-white"
                >
                    mila.
                </Link>

                <nav className="flex items-center gap-6">
                    {navItems.map((item) => {
                        const isActive =
                            item.href === '/'
                                ? url === '/'
                                : url.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-sm transition-colors ${
                                    isActive
                                        ? 'text-[#F5F5F5] font-medium'
                                        : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </header>
    );
}
