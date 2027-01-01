import { useEffect, useState } from 'react';

export default function IntroLoader() {
    const [visible, setVisible] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        return !sessionStorage.getItem('intro_seen');
    });
    const [progress, setProgress] = useState(0);
    const [revealing, setRevealing] = useState(false);

    useEffect(() => {
        if (!visible) return;

        const interval = window.setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    window.clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 24);

        const revealTimer = window.setTimeout(() => {
            setRevealing(true);
        }, 1450);

        const hideTimer = window.setTimeout(() => {
            sessionStorage.setItem('intro_seen', '1');
            setVisible(false);
        }, 2250);

        return () => {
            window.clearInterval(interval);
            window.clearTimeout(revealTimer);
            window.clearTimeout(hideTimer);
        };
    }, [visible]);

    if (!visible) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0A] p-8 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] sm:p-12 ${
                revealing ? '-translate-y-full' : 'translate-y-0'
            }`}
        >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                <span>Mila Lestary</span>
                <span>Portfolio</span>
            </div>

            <div className="flex flex-col items-end">
                <span className="font-mono text-6xl font-semibold tracking-tighter text-[#F5F5F5] sm:text-8xl">
                    {String(progress).padStart(2, '0')}%
                </span>
                <div className="mt-4 h-[1px] w-full bg-[#262626]">
                    <div
                        className="h-full bg-[#F5F5F5] transition-all duration-75"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
