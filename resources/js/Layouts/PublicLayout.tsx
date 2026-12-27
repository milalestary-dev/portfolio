import type { ReactNode } from 'react';
import Navbar from '@/Components/Navbar';
import Footer from '@/Components/Footer';

interface PublicLayoutProps {
    children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <div className="flex min-h-screen flex-col bg-[#0A0A0A] text-[#F5F5F5]">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}
