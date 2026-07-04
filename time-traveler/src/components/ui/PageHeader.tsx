import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex items-center gap-3 px-5 py-4">
      <Link href="/home" className="p-2 -ml-2 rounded-xl hover:bg-white/5">
        <ChevronLeft size={22} />
      </Link>
      <div>
        <h1 className="font-display text-xl font-bold">{title}</h1>
        {subtitle && <p className="text-xs text-tt-parchment/50">{subtitle}</p>}
      </div>
    </header>
  );
}
