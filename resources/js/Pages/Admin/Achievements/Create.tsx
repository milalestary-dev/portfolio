import type { FormEvent } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface CreateAchievementForm {
    title: string;
    issuer: string;
    year: string;
    description: string;
    certificate: File | null;
    credential_url: string;
    is_published: boolean;
    sort_order: number;
}

export default function Create() {
    const { data, setData, post, processing, errors } = useForm<CreateAchievementForm>({
        title: '',
        issuer: '',
        year: String(new Date().getFullYear()),
        description: '',
        certificate: null,
        credential_url: '',
        is_published: true,
        sort_order: 0,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/admin/achievements', { forceFormData: true });
    };

    return (
        <AdminLayout>
            <Head title="New Achievement" />

            <div className="mb-8 flex items-center justify-between">
                <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    New Achievement
                </h1>
                <Link
                    href="/admin/achievements"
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
                        <label className="block text-xs text-[#A1A1AA]">Issuer / Organizer *</label>
                        <input
                            type="text"
                            value={data.issuer}
                            onChange={(e) => setData('issuer', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                        {errors.issuer && <p className="mt-1 text-xs text-red-400">{errors.issuer}</p>}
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
                        <label className="block text-xs text-[#A1A1AA]">Credential URL</label>
                        <input
                            type="url"
                            value={data.credential_url}
                            onChange={(e) => setData('credential_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">Description</label>
                    <textarea
                        rows={3}
                        value={data.description}
                        onChange={(e) => setData('description', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                    />
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">Certificate Image</label>
                    <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => setData('certificate', e.target.files?.[0] ?? null)}
                        className="mt-1.5 block w-full text-xs text-[#A1A1AA]"
                    />
                    {errors.certificate && (
                        <p className="mt-1 text-xs text-red-400">{errors.certificate}</p>
                    )}
                </div>

                <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                        <input
                            type="checkbox"
                            checked={data.is_published}
                            onChange={(e) => setData('is_published', e.target.checked)}
                        />
                        Published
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
                    {processing ? 'Saving...' : 'Save Achievement'}
                </button>
            </form>
        </AdminLayout>
    );
}
