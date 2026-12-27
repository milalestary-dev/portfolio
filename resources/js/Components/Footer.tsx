import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="border-t border-[#262626] bg-[#0A0A0A]">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-[#A1A1AA] sm:flex-row">
                <p>© {new Date().getFullYear()} Mila Lestary. All rights reserved.</p>
                <div className="flex items-center gap-5">
                    <Link href="/projects" className="transition-colors hover:text-[#F5F5F5]">
                        Projects
                    </Link>
                    <Link href="/about" className="transition-colors hover:text-[#F5F5F5]">
                        About
                    </Link>
                    <Link href="/admin" className="transition-colors hover:text-[#F5F5F5]">
                        CMS
                    </Link>
                </div>
            </div>
        </footer>
    );
}
