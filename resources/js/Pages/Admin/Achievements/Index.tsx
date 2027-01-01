import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface AdminAchievementRow {
    id: number;
    title: string;
    issuer: string;
    year: string;
    certificate_url: string | null;
    is_published: boolean;
    sort_order: number;
}

interface IndexProps {
    achievements: AdminAchievementRow[];
}

export default function Index({ achievements }: IndexProps) {
    const handleDelete = (id: number, title: string) => {
        if (window.confirm(`Delete "${title}"?`)) {
            router.delete(`/admin/achievements/${id}`);
        }
    };

    return (
        <AdminLayout>
            <Head title="Manage Achievements" />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                        Achievements
                    </h1>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                        Manage competition awards and certificates.
                    </p>
                </div>

                <Link
                    href="/admin/achievements/create"
                    className="rounded-lg bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                >
                    + New Achievement
                </Link>
            </div>

            <div className="mt-8 overflow-hidden rounded-xl border border-[#262626] bg-[#141414]">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#262626] text-xs uppercase text-[#A1A1AA]">
                        <tr>
                            <th className="px-5 py-3.5">Title</th>
                            <th className="px-5 py-3.5">Issuer</th>
                            <th className="px-5 py-3.5">Year</th>
                            <th className="px-5 py-3.5">Status</th>
                            <th className="px-5 py-3.5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#262626]">
                        {achievements.length === 0 && (
                            <tr>
                                <td colSpan={5} className="px-5 py-10 text-center text-[#A1A1AA]">
                                    No achievements yet.
                                </td>
                            </tr>
                        )}
                        {achievements.map((item) => (
                            <tr key={item.id} className="hover:bg-[#0A0A0A]/40">
                                <td className="px-5 py-4 font-medium text-[#F5F5F5]">
                                    {item.title}
                                </td>
                                <td className="px-5 py-4 text-[#A1A1AA]">{item.issuer}</td>
                                <td className="px-5 py-4 text-[#A1A1AA]">{item.year}</td>
                                <td className="px-5 py-4">
                                    <span
                                        className={`rounded-md px-2 py-0.5 text-xs ${
                                            item.is_published
                                                ? 'bg-white/10 text-[#F5F5F5]'
                                                : 'bg-[#0A0A0A] text-[#A1A1AA]'
                                        }`}
                                    >
                                        {item.is_published ? 'Published' : 'Draft'}
                                    </span>
                                </td>
                                <td className="px-5 py-4 text-right">
                                    <div className="inline-flex items-center gap-3">
                                        <Link
                                            href={`/admin/achievements/${item.id}/edit`}
                                            className="text-xs text-[#F5F5F5] hover:underline"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(item.id, item.title)}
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
