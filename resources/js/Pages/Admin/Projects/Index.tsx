import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import type { ProjectCategory } from '@/types/portfolio';

interface AdminProjectRow {
    id: number;
    title: string;
    slug: string;
    category: ProjectCategory;
    year: string;
    thumbnail_url: string;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
}

interface IndexProps {
    projects: AdminProjectRow[];
}

export default function Index({ projects }: IndexProps) {
    const handleDelete = (id: number, title: string) => {
        if (window.confirm(`Delete "${title}"? This will also remove its images.`)) {
            router.delete(`/admin/projects/${id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Manage Projects" />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                        Projects
                    </h1>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                        Create, edit, and organize your portfolio projects.
                    </p>
                </div>

                <Link
                    href="/admin/projects/create"
                    className="rounded-lg bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                >
                    + New Project
                </Link>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-[#262626] bg-[#141414]">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#262626] text-xs uppercase text-[#A1A1AA]">
                        <tr>
                            <th className="px-5 py-3.5">Project</th>
                            <th className="px-5 py-3.5">Category</th>
                            <th className="px-5 py-3.5">Year</th>
                            <th className="px-5 py-3.5">Status</th>
                            <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#262626]">
                        {projects.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-5 py-10 text-center text-[#A1A1AA]">
                                    No projects yet.
                                </td>
                            </tr>
                        )}
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-[#0A0A0A]/40">
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-3">
                                        <img
                                            src={project.thumbnail_url}
                                            alt={project.title}
                                            className="h-10 w-14 rounded-md border border-[#262626] object-cover"
                                        />
                                        <div>
                                            <div className="font-medium text-[#F5F5F5]">
                                                {project.title}
                                            </div>
                                            <div className="text-xs text-[#A1A1AA]">
                                                /{project.slug}
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-5 py-4 uppercase text-xs text-[#A1A1AA]">
                                    {project.category}
                                </td>
                                <td className="px-5 py-4 text-[#A1A1AA]">{project.year}</td>
                                <td className="px-5 py-4">
                                    <div className="flex items-center gap-2">
                                        <span
                                            className={`rounded-md px-2 py-0.5 text-xs ${
                                                project.is_published
                                                    ? 'bg-white/10 text-[#F5F5F5]'
                                                    : 'bg-[#0A0A0A] text-[#A1A1AA]'
                                            }`}
                                        >
                                            {project.is_published ? 'Published' : 'Draft'}
                                        </span>
                                        {project.is_featured && (
                                            <span className="rounded-md border border-[#262626] px-2 py-0.5 text-xs text-[#A1A1AA]">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <div className="inline-flex items-center gap-3">
                                        <Link
                                            href={`/admin/projects/${project.id}/edit`}
                                            className="text-xs text-[#F5F5F5] hover:underline"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(project.id, project.title)}
                                            className="text-xs text-red-400 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    );
}
