"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { homeLink, modules } from "@/lib/modules";

const items = [
  { href: homeLink.href, title: homeLink.title, glyph: homeLink.glyph },
  ...modules.map((m) => ({ href: `/${m.slug}`, title: m.title, glyph: m.glyph })),
];

function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      {items.map((i) => {
        const active = path === i.href;
        return (
          <Link
            key={i.href}
            href={i.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${
              active ? "bg-volt-plasma text-white" : "text-slate-300 hover:bg-white/5"
            }`}
          >
            <span className={`grid h-7 w-7 place-items-center rounded-lg text-[11px] font-semibold ${active ? "bg-black/25" : "bg-white/5 text-volt"}`}>
              {i.glyph}
            </span>
            {i.title}
          </Link>
        );
      })}
    </nav>
  );
}

function Account({ email }: { email?: string | null }) {
  if (!email) return null;
  return (
    <div className="mt-6 border-t border-white/10 pt-4">
      <p className="truncate px-2 text-xs text-slate-400">{email}</p>
      <form action="/auth/signout" method="post">
        <button className="mt-2 w-full rounded-xl bg-white/5 px-3 py-2 text-left text-sm hover:bg-white/10">Sign out</button>
      </form>
    </div>
  );
}

export default function AppShell({ children, email }: { children: React.ReactNode; email?: string | null }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();

  if (path.startsWith("/login")) {
    return <main className="grid min-h-dvh place-items-center p-4">{children}</main>;
  }

  return (
    <div className="mx-auto flex min-h-dvh max-w-7xl">
      <aside className="glass sticky top-0 hidden h-dvh w-64 shrink-0 overflow-y-auto p-4 md:block">
        <div className="mb-6 px-2 text-lg font-semibold tracking-tight">HUR Digital Scripter</div>
        <Nav />
        <Account email={email} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="glass sticky top-0 z-20 flex items-center justify-between px-4 py-3 md:hidden">
          <span className="font-semibold">HUR Digital Scripter</span>
          <button
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-lg bg-white/5 px-3 py-1.5 text-sm"
          >
            Menu
          </button>
        </header>

        {open && (
          <div id="mobile-menu" role="dialog" aria-modal="true" className="fixed inset-0 z-30 bg-black/80 md:hidden">
            <div className="glass ml-auto h-full w-72 overflow-y-auto p-4">
              <button onClick={() => setOpen(false)} className="mb-4 rounded-lg bg-white/5 px-3 py-1.5 text-sm">
                Close
              </button>
              <Nav onNavigate={() => setOpen(false)} />
              <Account email={email} />
            </div>
          </div>
        )}

        <main className="flex-1 px-4 py-6 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
