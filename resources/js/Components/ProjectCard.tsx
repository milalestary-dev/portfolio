import { Link } from '@inertiajs/react';
import type { ProjectCard as ProjectCardType } from '@/types/portfolio';

interface ProjectCardProps {
    project: ProjectCardType;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link
            href={`/projects/${project.slug}`}
            className="group block overflow-hidden rounded-xl border border-[#262626] bg-[#141414] transition-colors hover:border-[#404040]"
        >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A]">
                <img
                    src={project.thumbnail_url}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                />
            </div>

            <div className="p-5">
                <div className="mb-2 flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                    <span className="uppercase tracking-wider">{project.category}</span>
                    <span>{project.year}</span>
                </div>

                <h3 className="text-base font-medium text-[#F5F5F5] transition-colors group-hover:text-white">
                    {project.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-sm text-[#A1A1AA]">
                    {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech_stack.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="rounded-md border border-[#262626] bg-[#0A0A0A] px-2 py-0.5 text-[11px] text-[#A1A1AA]"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </Link>
    );
}
