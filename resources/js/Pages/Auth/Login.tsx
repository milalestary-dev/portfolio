import type { FormEvent } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        post('/login');
    };

    return (
        <>
            <Head title="Admin Login" />
            <div className="flex min-h-screen items-center justify-center bg-[#0A0A0A] px-6 text-[#F5F5F5]">
                <div className="w-full max-w-sm rounded-2xl border border-[#262626] bg-[#141414] p-8">
                    <h1 className="text-xl font-semibold tracking-tight">Admin Login</h1>
                    <p className="mt-1 text-sm text-[#A1A1AA]">
                        Sign in to manage portfolio projects and settings.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <div>
                            <label htmlFor="email" className="block text-xs font-medium text-[#A1A1AA]">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5] outline-none focus:border-[#F5F5F5]"
                                required
                                autoFocus
                            />
                            {errors.email && (
                                <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-xs font-medium text-[#A1A1AA]">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="mt-1.5 w-full rounded-lg border border-[#262626] bg-[#0A0A0A] px-3.5 py-2 text-sm text-[#F5F5F5] outline-none focus:border-[#F5F5F5]"
                                required
                            />
                            {errors.password && (
                                <p className="mt-1 text-xs text-red-400">{errors.password}</p>
                            )}
                        </div>

                        <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="rounded border-[#262626] bg-[#0A0A0A]"
                            />
                            Remember me
                        </label>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0A0A0A] transition-colors hover:bg-[#E5E5E5] disabled:opacity-50"
                        >
                            {processing ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}
