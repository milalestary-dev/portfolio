import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ProjectCard from '@/Components/ProjectCard';
import HeroScene from '@/Components/Three/HeroScene';
import type { Achievement, ProjectCard as ProjectCardType, SiteSettingsMap } from '@/types/portfolio';

interface HomeProps {
    settings: SiteSettingsMap;
    featuredProjects: ProjectCardType[];
    achievements: Achievement[];
}

export default function Home({ settings, featuredProjects, achievements }: HomeProps) {
    return (
        <PublicLayout>
            <Head title={settings.hero_title || 'Home'} />

            <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
                <div>
                    {settings.availability_text && (
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#262626] bg-[#141414] px-3.5 py-1 text-xs text-[#A1A1AA]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
                            {settings.availability_text}
                        </div>
                    )}

                    <h1 className="text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
                        {settings.hero_title}
                    </h1>

                    <p className="mt-4 max-w-lg text-base leading-relaxed text-[#A1A1AA]">
                        {settings.hero_subtitle}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                        <Link
                            href="/projects"
                            className="rounded-lg bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                        >
                            View Projects
                        </Link>
                        <Link
                            href="/about"
                            className="rounded-lg border border-[#262626] bg-[#141414] px-5 py-2.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#404040]"
                        >
                            About & Contact
                        </Link>
                    </div>
                </div>

                <div className="h-[320px] w-full md:h-[420px]">
                    <HeroScene />
                </div>
            </section>

            <section className="border-t border-[#262626] bg-[#0A0A0A]">
                <div className="mx-auto max-w-6xl px-6 py-20">
                    <div className="mb-10 flex items-end justify-between">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                                Featured Work
                            </h2>
                            <p className="mt-1 text-sm text-[#A1A1AA]">
                                Selected web development and UI/UX design projects.
                            </p>
                        </div>
                        <Link
                            href="/projects"
                            className="text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                        >
                            All projects →
                        </Link>
                    </div>

                    {featuredProjects.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {featuredProjects.map((project) => (
                                <ProjectCard key={project.id} project={project} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#262626] bg-[#141414] p-12 text-center text-sm text-[#A1A1AA]">
                            No featured projects published yet.
                        </div>
                    )}
                </div>
            </section>

            <section className="border-t border-[#262626] bg-[#0A0A0A]">
                <div className="mx-auto max-w-6xl px-6 py-20">
                    <div className="mb-10">
                        <h2 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                            Achievements & Certificates
                        </h2>
                        <p className="mt-1 text-sm text-[#A1A1AA]">
                            Competition awards, recognitions, and certifications.
                        </p>
                    </div>

                    {achievements.length > 0 ? (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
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
                    ) : (
                        <div className="rounded-xl border border-[#262626] bg-[#141414] p-12 text-center text-sm text-[#A1A1AA]">
                            No achievements published yet.
                        </div>
                    )}
                </div>
            </section>
        </PublicLayout>
    );
}
