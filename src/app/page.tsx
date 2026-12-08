import Link from "next/link";
import { modules } from "@/lib/modules";

const empty = [
  { title: "Daily tasks", note: "No tasks yet. The scheduler arrives in Stage 9.", href: "/scheduler" },
  { title: "Recent projects", note: "No projects yet. Video projects arrive in Stage 5.", href: "/video" },
  { title: "Processing jobs", note: "No jobs running. Video processing arrives in Stage 5.", href: "/video" },
  { title: "Trending topics", note: "No research yet. Trend sources need API credentials (Stage 8).", href: "/trends" },
  { title: "Automations", note: "None created. The Automation Center arrives in Stage 9.", href: "/automation" },
  { title: "Productivity", note: "Nothing to measure yet. Real numbers only, from Stage 10.", href: "/analytics" },
];

export default function Home() {
  const quick = modules.filter((m) => ["assistant", "video", "shorts", "captions", "trends"].includes(m.slug));
  return (
    <div className="space-y-8">
      <section className="glass rounded-3xl p-6 md:p-8">
        <div className="flex items-center gap-4">
          <div className="brain-pulse grid h-16 w-16 shrink-0 place-items-center rounded-full bg-volt-plasma text-lg font-semibold">
            HUR
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">HUR AI Brain</h1>
            <p className="mt-1 max-w-prose text-sm text-slate-300">
              Not connected yet. The Brain and its ten specialist agents are built in Stage 3, and need an AI provider key before they can answer.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="quick">
        <h2 id="quick" className="mb-3 text-lg font-semibold">Quick actions</h2>
        <div className="flex flex-wrap gap-2">
          {quick.map((m) => (
            <Link key={m.slug} href={`/${m.slug}`} className="glass rounded-full px-4 py-2 text-sm hover:bg-white/10">
              {m.title}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="overview">
        <h2 id="overview" className="mb-3 text-lg font-semibold">Workspace overview</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {empty.map((e) => (
            <Link key={e.title} href={e.href} className="glass rounded-2xl p-4 hover:bg-white/10">
              <h3 className="font-medium">{e.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{e.note}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="build">
        <h2 id="build" className="mb-3 text-lg font-semibold">Build progress</h2>
        <ul className="glass divide-y divide-white/5 rounded-2xl">
          <li className="flex items-center justify-between px-4 py-3 text-sm">
            <span>Stage 1: foundation, design and navigation</span>
            <span className="text-volt">Done</span>
          </li>
          <li className="flex items-center justify-between px-4 py-3 text-sm">
            <span>Stage 2: sign-in, database and storage</span>
            <span className="text-slate-400">Code ready, needs Supabase connection</span>
          </li>
          {modules.map((m) => (
            <li key={m.slug} className="flex items-center justify-between px-4 py-3 text-sm">
              <span>{m.title}</span>
              <span className="text-slate-400">Stage {m.stage}, not built</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
