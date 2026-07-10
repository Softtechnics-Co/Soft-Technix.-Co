import Image from "next/image";

// Next.js renders this automatically while the root route segment loads.
export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-paper dark:bg-ink">
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/logo.svg"
          alt="Soft-Technix"
          width={70}
          height={96}
          className="h-16 w-auto animate-pulse-slow"
          priority
        />
        <span className="font-mono text-xs tracking-[0.3em] uppercase text-violet/70">
          Loading
        </span>
      </div>
    </div>
  );
}
