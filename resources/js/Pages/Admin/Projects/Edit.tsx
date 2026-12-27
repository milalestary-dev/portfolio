import type { FormEvent } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import type { ProjectCategory, ProjectDetail } from '@/types/portfolio';

interface EditProps {
    project: ProjectDetail & {
        is_published: boolean;
        sort_order: number;
    };
}

interface EditFormData {
    _method: 'PUT';
    title: string;
    slug: string;
    category: ProjectCategory;
    summary: string;
    problem: string;
    solution: string;
    content: string;
    role: string;
    timeline: string;
    year: string;
    tech_stack: string[];
    thumbnail: File | null;
    gallery: File[];
    demo_url: string;
    repo_url: string;
    figma_url: string;
    is_featured: boolean;
    is_published: boolean;
    sort_order: number;
}

export default function Edit({ project }: EditProps) {
    const { data, setData, post, processing, errors } = useForm<EditFormData>({
        _method: 'PUT',
        title: project.title,
        slug: project.slug,
        category: project.category,
        summary: project.summary,
        problem: project.problem ?? '',
        solution: project.solution ?? '',
        content: project.content ?? '',
        role: project.role,
        timeline: project.timeline ?? '',
        year: project.year,
        tech_stack: project.tech_stack,
        thumbnail: null,
        gallery: [],
        demo_url: project.demo_url ?? '',
        repo_url: project.repo_url ?? '',
        figma_url: project.figma_url ?? '',
        is_featured: project.is_featured,
        is_published: project.is_published,
        sort_order: project.sort_order,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post(`/admin/projects/${project.id}`, { forceFormData: true });
    };

    const handleDeleteImage = (imageId: number) => {
        if (window.confirm('Remove this gallery image?')) {
            router.delete(`/admin/project-images/${imageId}`);
        }
    };

    return (
        <AdminLayout>
            <Head title={`Edit ${project.title}`} />

            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    Edit Project
                </h1>
                <Link
                    href="/admin/projects"
                    className="text-xs text-[#A1A1AA] hover:text-[#F5F5F5]"
                >
                    ← Back
                </Link>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-[#262626] bg-[#141414] p-6"
            >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Title *</label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                        {errors.title && <p className="mt-1 text-xs text-red-400">{errors.title}</p>}
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Slug</label>
                        <input
                            type="text"
                            value={data.slug}
                            onChange={(e) => setData('slug', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                        {errors.slug && <p className="mt-1 text-xs text-red-400">{errors.slug}</p>}
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Category *</label>
                        <select
                            value={data.category}
                            onChange={(e) => setData('category', e.target.value as ProjectCategory)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        >
                            <option value="web">Web</option>
                            <option value="figma">Figma</option>
                            <option value="playground">Playground</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Year *</label>
                        <input
                            type="text"
                            maxLength={4}
                            value={data.year}
                            onChange={(e) => setData('year', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Role *</label>
                        <input
                            type="text"
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Timeline</label>
                        <input
                            type="text"
                            value={data.timeline}
                            onChange={(e) => setData('timeline', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">Summary *</label>
                    <textarea
                        rows={2}
                        value={data.summary}
                        onChange={(e) => setData('summary', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        required
                    />
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">
                        Tech Stack (comma separated) *
                    </label>
                    <input
                        type="text"
                        value={data.tech_stack.join(', ')}
                        onChange={(e) =>
                            setData(
                                'tech_stack',
                                e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean)
                            )
                        }
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">
                            Replace Thumbnail (optional)
                        </label>
                        <img
                            src={project.thumbnail_url}
                            alt={project.title}
                            className="mt-2 h-24 w-36 rounded-lg border border-[#262626] object-cover"
                        />
                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => setData('thumbnail', e.target.files?.[0] ?? null)}
                            className="mt-2 block w-full text-xs text-[#A1A1AA]"
                        />
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Add Gallery Images</label>
                        <input
                            type="file"
                            multiple
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) =>
                                setData('gallery', e.target.files ? Array.from(e.target.files) : [])
                            }
                            className="mt-2 block w-full text-xs text-[#A1A1AA]"
                        />
                        {project.images.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-3">
                                {project.images.map((image) => (
                                    <div key={image.id} className="relative">
                                        <img
                                            src={image.image_url}
                                            alt={image.caption ?? 'Gallery'}
                                            className="h-16 w-24 rounded-md border border-[#262626] object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => handleDeleteImage(image.id)}
                                            className="mt-1 block text-[11px] text-red-400 hover:underline"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                    <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <input
                            type="checkbox"
                            checked={data.is_published}
                            onChange={(e) => setData('is_published', e.target.checked)}
                        />
                        Published
                    </label>
                    <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <input
                            type="checkbox"
                            checked={data.is_featured}
                            onChange={(e) => setData('is_featured', e.target.checked)}
                        />
                        Featured
                    </label>
                    <div className="flex items-center gap-2">
                        <label className="text-xs text-[#A1A1AA]">Sort Order</label>
                        <input
                            type="number"
                            min={0}
                            value={data.sort_order}
                            onChange={(e) => setData('sort_order', Number(e.target.value))}
                            className="w-20 rounded-lg border border-[#262626] bg-[#0A0A0A] px-2.5 py-1 text-xs text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-lg bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] disabled:opacity-50"
                >
                    {processing ? 'Updating...' : 'Update Project'}
                </button>
            </form>
        </AdminLayout>
    );
}
