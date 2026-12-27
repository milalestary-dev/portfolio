import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import type { ProjectDetail as ProjectDetailType, ProjectNav } from '@/types/portfolio';

interface ProjectDetailProps {
    project: ProjectDetailType;
    nextProject: ProjectNav | null;
}

export default function ProjectDetail({ project, nextProject }: ProjectDetailProps) {
    return (
        <PublicLayout>
            <Head title={project.title} />

            <article className="mx-auto max-w-4xl px-6 py-16 md:py-20">
                <Link
                    href="/projects"
                    className="inline-flex items-center text-xs text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                >
                    ← Back to Projects
                </Link>

                <header className="mt-8 border-b border-[#262626] pb-8">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-[#A1A1AA]">
                        <span>{project.category}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                    </div>

                    <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
                        {project.title}
                    </h1>

                    <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                        {project.summary}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-[#262626] bg-[#141414] p-5 text-sm sm:grid-cols-3">
                        <div>
                            <span className="block text-xs text-[#A1A1AA]">Role</span>
                            <span className="mt-1 block font-medium text-[#F5F5F5]">{project.role}</span>
                        </div>
                        {project.timeline && (
                            <div>
                                <span className="block text-xs text-[#A1A1AA]">Timeline</span>
                                <span className="mt-1 block font-medium text-[#F5F5F5]">{project.timeline}</span>
                            </div>
                        )}
                        <div className="col-span-2 sm:col-span-1">
                            <span className="block text-xs text-[#A1A1AA]">Stack</span>
                            <span className="mt-1 block font-medium text-[#F5F5F5]">
                                {project.tech_stack.join(', ')}
                            </span>
                        </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                        {project.demo_url && (
                            <a
                                href={project.demo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg bg-[#FFFFFF] px-4 py-2 text-xs font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                            >
                                Live Demo ↗
                            </a>
                        )}
                        {project.figma_url && (
                            <a
                                href={project.figma_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#404040]"
                            >
                                Figma File ↗
                            </a>
                        )}
                        {project.repo_url && (
                            <a
                                href={project.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-lg border border-[#262626] bg-[#141414] px-4 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#404040]"
                            >
                                Repository ↗
                            </a>
                        )}
                    </div>
                </header>

                <div className="mt-10 overflow-hidden rounded-xl border border-[#262626] bg-[#141414]">
                    <img
                        src={project.thumbnail_url}
                        alt={project.title}
                        className="w-full object-cover"
                    />
                </div>

                {(project.problem || project.solution || project.content) && (
                    <div className="mt-12 space-y-10">
                        {project.problem && (
                            <section>
                                <h2 className="text-lg font-medium text-[#F5F5F5]">Problem</h2>
                                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#A1A1AA]">
                                    {project.problem}
                                </p>
                            </section>
                        )}

                        {project.solution && (
                            <section>
                                <h2 className="text-lg font-medium text-[#F5F5F5]">Solution</h2>
                                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#A1A1AA]">
                                    {project.solution}
                                </p>
                            </section>
                        )}

                        {project.content && (
                            <section>
                                <h2 className="text-lg font-medium text-[#F5F5F5]">Details</h2>
                                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#A1A1AA]">
                                    {project.content}
                                </p>
                            </section>
                        )}
                    </div>
                )}

                {project.images.length > 0 && (
                    <section className="mt-12 space-y-6">
                        <h2 className="text-lg font-medium text-[#F5F5F5]">Gallery</h2>
                        <div className="space-y-6">
                            {project.images.map((image) => (
                                <figure
                                    key={image.id}
                                    className="overflow-hidden rounded-xl border border-[#262626] bg-[#141414]"
                                >
                                    <img
                                        src={image.image_url}
                                        alt={image.caption ?? project.title}
                                        className="w-full object-cover"
                                        loading="lazy"
                                    />
                                    {image.caption && (
                                        <figcaption className="border-t border-[#262626] px-4 py-3 text-xs text-[#A1A1AA]">
                                            {image.caption}
                                        </figcaption>
                                    )}
                                </figure>
                            ))}
                        </div>
                    </section>
                )}

                {nextProject && (
                    <div className="mt-16 border-t border-[#262626] pt-8">
                        <span className="text-xs uppercase tracking-wider text-[#A1A1AA]">
                            Next Project
                        </span>
                        <Link
                            href={`/projects/${nextProject.slug}`}
                            className="mt-2 flex items-center justify-between rounded-xl border border-[#262626] bg-[#141414] p-6 transition-colors hover:border-[#404040]"
                        >
                            <div>
                                <span className="text-xs uppercase text-[#A1A1AA]">
                                    {nextProject.category}
                                </span>
                                <h3 className="mt-1 text-lg font-medium text-[#F5F5F5]">
                                    {nextProject.title}
                                </h3>
                            </div>
                            <span className="text-sm text-[#A1A1AA]">→</span>
                        </Link>
                    </div>
                )}
            </article>
        </PublicLayout>
    );
}
