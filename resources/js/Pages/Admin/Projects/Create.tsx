import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import type { ProjectCategory } from '@/types/portfolio';

interface CreateFormData {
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

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<CreateFormData>({
        title: '',
        slug: '',
        category: 'web',
        summary: '',
        problem: '',
        solution: '',
        content: '',
        role: '',
        timeline: '',
        year: String(new Date().getFullYear()),
        tech_stack: ['Laravel', 'React'],
        thumbnail: null,
        gallery: [],
        demo_url: '',
        repo_url: '',
        figma_url: '',
        is_featured: false,
        is_published: false,
        sort_order: 0,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/admin/projects', { forceFormData: true });
    };

    return (
        <AdminLayout>
            <Head title="New Project" />

            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    New Project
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
                        <label className="block text-xs text-[#A1A1AA]">Slug (optional)</label>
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
                        {errors.year && <p className="mt-1 text-xs text-red-400">{errors.year}</p>}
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
                        {errors.role && <p className="mt-1 text-xs text-red-400">{errors.role}</p>}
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
                    {errors.summary && <p className="mt-1 text-xs text-red-400">{errors.summary}</p>}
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
                    {errors.tech_stack && (
                        <p className="mt-1 text-xs text-red-400">{errors.tech_stack}</p>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Thumbnail *</label>
                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => setData('thumbnail', e.target.files?.[0] ?? null)}
                            className="mt-1.5 block w-full text-xs text-[#A1A1AA]"
                            required
                        />
                        {errors.thumbnail && (
                            <p className="mt-1 text-xs text-red-400">{errors.thumbnail}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Gallery Images</label>
                        <input
                            type="file"
                            multiple
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) =>
                                setData('gallery', e.target.files ? Array.from(e.target.files) : [])
                            }
                            className="mt-1.5 block w-full text-xs text-[#A1A1AA]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Demo URL</label>
                        <input
                            type="url"
                            value={data.demo_url}
                            onChange={(e) => setData('demo_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Repo URL</label>
                        <input
                            type="url"
                            value={data.repo_url}
                            onChange={(e) => setData('repo_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Figma URL</label>
                        <input
                            type="url"
                            value={data.figma_url}
                            onChange={(e) => setData('figma_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Problem</label>
                        <textarea
                            rows={3}
                            value={data.problem}
                            onChange={(e) => setData('problem', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Solution</label>
                        <textarea
                            rows={3}
                            value={data.solution}
                            onChange={(e) => setData('solution', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">Content</label>
                    <textarea
                        rows={4}
                        value={data.content}
                        onChange={(e) => setData('content', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                    />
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
                    {processing ? 'Saving...' : 'Save Project'}
                </button>
            </form>
        </AdminLayout>
    );
}
