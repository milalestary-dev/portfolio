import type { FormEvent } from 'react';
import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import type { SiteSettingsMap } from '@/types/portfolio';

interface SettingsEditProps {
    settings: SiteSettingsMap;
}

export default function Edit({ settings }: SettingsEditProps) {
    const { data, setData, put, processing, errors } = useForm<SiteSettingsMap>({
        hero_title: settings.hero_title ?? '',
        hero_subtitle: settings.hero_subtitle ?? '',
        availability_text: settings.availability_text ?? '',
        about_bio: settings.about_bio ?? '',
        email: settings.email ?? '',
        github_url: settings.github_url ?? '',
        linkedin_url: settings.linkedin_url ?? '',
        instagram_url: settings.instagram_url ?? '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        put('/admin/settings');
    };

    return (
        <AdminLayout>
            <Head title="Site Settings" />

            <div className="mb-8">
                <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                    Site Settings
                </h1>
                <p className="mt-1 text-sm text-[#A1A1AA]">
                    Manage hero copy, bio, and social links.
                </p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 rounded-xl border border-[#262626] bg-[#141414] p-6"
            >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Hero Title *</label>
                        <input
                            type="text"
                            value={data.hero_title}
                            onChange={(e) => setData('hero_title', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                        {errors.hero_title && (
                            <p className="mt-1 text-xs text-red-400">{errors.hero_title}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Availability Text *</label>
                        <input
                            type="text"
                            value={data.availability_text}
                            onChange={(e) => setData('availability_text', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">Hero Subtitle *</label>
                    <textarea
                        rows={2}
                        value={data.hero_subtitle}
                        onChange={(e) => setData('hero_subtitle', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        required
                    />
                </div>

                <div>
                    <label className="block text-xs text-[#A1A1AA]">About Bio *</label>
                    <textarea
                        rows={4}
                        value={data.about_bio}
                        onChange={(e) => setData('about_bio', e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Email *</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">GitHub URL</label>
                        <input
                            type="url"
                            value={data.github_url}
                            onChange={(e) => setData('github_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">LinkedIn URL</label>
                        <input
                            type="url"
                            value={data.linkedin_url}
                            onChange={(e) => setData('linkedin_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                    <div>
                        <label className="block text-xs text-[#A1A1AA]">Instagram URL</label>
                        <input
                            type="url"
                            value={data.instagram_url}
                            onChange={(e) => setData('instagram_url', e.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5]"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="rounded-lg bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] disabled:opacity-50"
                >
                    {processing ? 'Saving...' : 'Save Settings'}
                </button>
            </form>
        </AdminLayout>
    );
}
