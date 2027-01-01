import type { ReactNode } from 'react';
import { Link, usePage } from '@inertiajs/react';

interface AdminLayoutProps {
    children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const { url } = usePage();

    const navLinks = [
        { label: 'Dashboard', href: '/admin' },
        { label: 'Projects', href: '/admin/projects' },
        { label: 'Achievements', href: '/admin/achievements' },
        { label: 'Settings', href: '/admin/settings' },
    ];

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5]">
            <header className="border-b border-[#262626] bg-[#141414]">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
                    <div className="flex items-center gap-8">
                        <Link
                            href="/admin"
                            className="text-sm font-semibold tracking-tight text-[#F5F5F5]"
                        >
                            CMS Admin
                        </Link>
                        <nav className="flex items-center gap-5">
                            {navLinks.map((link) => {
                                const isActive =
                                    link.href === '/admin'
                                        ? url === '/admin'
                                        : url.startsWith(link.href);

                                return (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={`text-sm transition-colors ${
                                            isActive
                                                ? 'font-medium text-[#F5F5F5]'
                                                : 'text-[#A1A1AA] hover:text-[#F5F5F5]'
                                        }`}
                                    >
                                        {link.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/"
                            className="text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                        >
                            View Site
                        </Link>
                        <Link
                            href="/logout"
                            method="post"
                            as="button"
                            className="rounded-lg border border-[#262626] bg-[#0A0A0A] px-3 py-1.5 text-xs text-[#F5F5F5] transition-colors hover:border-[#404040]"
                        >
                            Logout
                        </Link>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        </div>
    );
}
