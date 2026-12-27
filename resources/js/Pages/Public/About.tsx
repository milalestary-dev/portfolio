import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { SiteSettingsMap } from '@/types/portfolio';

interface AboutProps {
    settings: SiteSettingsMap;
}

export default function About({ settings }: AboutProps) {
    const links = [
        { label: 'Email', href: settings.email ? `mailto:${settings.email}` : '', text: settings.email },
        { label: 'GitHub', href: settings.github_url, text: 'GitHub' },
        { label: 'LinkedIn', href: settings.linkedin_url, text: 'LinkedIn' },
        { label: 'Instagram', href: settings.instagram_url, text: 'Instagram' },
    ].filter((item) => Boolean(item.href));

    return (
        <PublicLayout>
            <Head title="About" />

            <section className="mx-auto max-w-3xl px-6 py-16 md:py-24">
                <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">
                    About
                </h1>

                <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-[#A1A1AA]">
                    {settings.about_bio}
                </p>

                <div className="mt-12 border-t border-[#262626] pt-10">
                    <h2 className="text-lg font-medium text-[#F5F5F5]">Contact & Links</h2>
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {links.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                target={link.label === 'Email' ? undefined : '_blank'}
                                rel={link.label === 'Email' ? undefined : 'noreferrer'}
                                className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] px-5 py-4 text-sm transition-colors hover:border-[#404040]"
                            >
                                <span className="text-[#A1A1AA]">{link.label}</span>
                                <span className="font-medium text-[#F5F5F5]">{link.text} ↗</span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
