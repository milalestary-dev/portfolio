import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { Achievement, SiteSettingsMap } from '@/types/portfolio';

interface AboutProps {
    settings: SiteSettingsMap;
    achievements: Achievement[];
}

export default function About({ settings, achievements }: AboutProps) {
    const links = [
        { label: 'Email', href: settings.email ? `mailto:${settings.email}` : '', text: settings.email },
        { label: 'GitHub', href: settings.github_url, text: 'GitHub' },
        { label: 'LinkedIn', href: settings.linkedin_url, text: 'LinkedIn' },
        { label: 'Instagram', href: settings.instagram_url, text: 'Instagram' },
    ].filter((item) => Boolean(item.href));

    return (
        <PublicLayout>
            <Head title="About" />

            <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
                <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">
                    About
                </h1>

                <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-[#A1A1AA]">
                    {settings.about_bio}
                </p>

                {achievements.length > 0 && (
                    <div className="mt-14 border-t border-[#262626] pt-10">
                        <h2 className="text-lg font-medium text-[#F5F5F5]">
                            Achievements & Certificates
                        </h2>
                        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                            {achievements.map((item) => (
                                <div
                                    key={item.id}
                                    className="overflow-hidden rounded-xl border border-[#262626] bg-[#141414]/90 backdrop-blur-sm"
                                >
                                    {item.certificate_url && (
                                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                                            <img
                                                src={item.certificate_url}
                                                alt={item.title}
                                                className="h-full w-full object-cover"
                                                loading="lazy"
                                            />
                                        </div>
                                    )}
                                    <div className="p-5">
                                        <div className="flex items-center justify-between text-xs text-[#A1A1AA]">
                                            <span>{item.issuer}</span>
                                            <span>{item.year}</span>
                                        </div>
                                        <h3 className="mt-1.5 text-base font-medium text-[#F5F5F5]">
                                            {item.title}
                                        </h3>
                                        {item.description && (
                                            <p className="mt-1.5 text-sm text-[#A1A1AA]">
                                                {item.description}
                                            </p>
                                        )}
                                        {item.credential_url && (
                                            <a
                                                href={item.credential_url}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="mt-3 inline-block text-xs text-[#F5F5F5] hover:underline"
                                            >
                                                View Credential
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="mt-14 border-t border-[#262626] pt-10">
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
                                <span className="font-medium text-[#F5F5F5]">{link.text}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
