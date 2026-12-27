import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

interface DashboardProps {
    stats: {
        total: number;
        published: number;
        draft: number;
        by_category: {
            web: number;
            figma: number;
            playground: number;
        };
    };
}

export default function Dashboard({ stats }: DashboardProps) {
    const summaryCards = [
        { label: 'Total Projects', value: stats.total },
        { label: 'Published', value: stats.published },
        { label: 'Draft', value: stats.draft },
    ];

    const categoryCards = [
        { label: 'Web', value: stats.by_category.web },
        { label: 'Figma', value: stats.by_category.figma },
        { label: 'Playground', value: stats.by_category.playground },
    ];

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-[#F5F5F5]">
                        Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                        Overview of your portfolio content.
                    </p>
                </div>

                <Link
                    href="/admin/projects/create"
                    className="rounded-lg bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5]"
                >
                    + New Project
                </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {summaryCards.map((card) => (
                    <div
                        key={card.label}
                        className="rounded-xl border border-[#262626] bg-[#141414] p-6"
                    >
                        <span className="text-xs text-[#A1A1AA]">{card.label}</span>
                        <p className="mt-2 text-3xl font-semibold text-[#F5F5F5]">{card.value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {categoryCards.map((card) => (
                    <div
                        key={card.label}
                        className="rounded-xl border border-[#262626] bg-[#141414] p-5"
                    >
                        <span className="text-xs text-[#A1A1AA]">{card.label}</span>
                        <p className="mt-1 text-xl font-medium text-[#F5F5F5]">{card.value}</p>
                    </div>
                ))}
            </div>
        </AdminLayout>
    );
}
