"use client";

import { Globe } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/dictionaries";

export function LangSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const targetLocale: Locale = locale === "en" ? "ms" : "en";
  const targetPath =
    targetLocale === "ms"
      ? pathname === "/"
        ? "/ms/"
        : pathname.replace(/^\/en(?=\/|$)/, "/ms")
      : pathname.replace(/^\/ms(?=\/|$)/, "") || "/";

  return (
    <Link
      href={targetPath || `/${targetLocale}`}
      prefetch={false}
      className="flex h-10 items-center gap-1.5 rounded-xl border border-black/10 bg-white/60 px-3 text-sm font-semibold uppercase tracking-widest text-zinc-700 transition hover:border-primary-600 hover:text-primary-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
      aria-label={`${targetLocale.toUpperCase()}: ${label}`}
    >
      <Globe size={16} />
      {targetLocale}
    </Link>
  );
}
