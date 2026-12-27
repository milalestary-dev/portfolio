import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ProjectCard from '@/Components/ProjectCard';
import type { ProjectCard as ProjectCardType } from '@/types/portfolio';

interface ProjectsProps {
    projects: ProjectCardType[];
    activeCategory: string;
}

const categories = [
    { key: 'all', label: 'All' },
    { key: 'web', label: 'Web' },
    { key: 'figma', label: 'Figma' },
    { key: 'playground', label: 'Playground' },
];

export default function Projects({ projects, activeCategory }: ProjectsProps) {
    return (
        <PublicLayout>
            <Head title="Projects" />

            <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
                <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-8 md:flex-row md:items-end">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-[#F5F5F5]">
                            Projects
                        </h1>
                        <p className="mt-2 text-sm text-[#A1A1AA]">
                            Web applications, Figma design systems, and interactive experiments.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {categories.map((cat) => {
                            const isActive = activeCategory === cat.key;
                            const href =
                                cat.key === 'all' ? '/projects' : `/projects?category=${cat.key}`;

                            return (
                                <Link
                                    key={cat.key}
                                    href={href}
                                    preserveScroll
                                    className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                                        isActive
                                            ? 'border-[#F5F5F5] bg-[#FFFFFF] text-[#0A0A0A]'
                                            : 'border-[#262626] bg-[#141414] text-[#A1A1AA] hover:border-[#404040] hover:text-[#F5F5F5]'
                                    }`}
                                >
                                    {cat.label}
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {projects.length > 0 ? (
                    <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {projects.map((project) => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                ) : (
                    <div className="mt-10 rounded-xl border border-[#262626] bg-[#141414] p-12 text-center text-sm text-[#A1A1AA]">
                        No projects found in this category.
                    </div>
                )}
            </section>
        </PublicLayout>
    );
}
