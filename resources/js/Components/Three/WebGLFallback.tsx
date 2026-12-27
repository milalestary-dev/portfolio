export default function WebGLFallback() {
    return (
        <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[#262626] bg-[#141414]/60">
            <div className="relative flex h-40 w-40 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-[#262626]" />
                <div className="h-24 w-24 rotate-45 rounded-2xl border border-[#404040] bg-[#0A0A0A]" />
            </div>
        </div>
    );
}
