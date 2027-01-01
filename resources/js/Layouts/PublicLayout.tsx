import type { ReactNode } from 'react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';
import IntroLoader from '@/Components/Three/IntroLoader';
import GlobalBackground3D from '@/Components/Three/GlobalBackground3D';

interface PublicLayoutProps {
    children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <div className="relative flex min-h-screen flex-col bg-[#0A0A0A] text-[#F5F5F5]">
            <GlobalBackground3D />
            <IntroLoader />
            <Navbar />
            <main className="relative z-10 flex-1">{children}</main>
            <Footer />
        </div>
    );
}
