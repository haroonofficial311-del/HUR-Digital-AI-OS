import { notFound } from "next/navigation";
import { modules } from "@/lib/modules";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export default function ModulePage({ params }: { params: { slug: string } }) {
  const m = modules.find((x) => x.slug === params.slug);
  if (!m) notFound();

  return (
    <div className="max-w-2xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{m.title}</h1>
        <p className="mt-2 text-slate-300">{m.summary}</p>
      </header>

      <div className="glass rounded-2xl p-5">
        <p className="font-medium">Not built yet. Scheduled for Stage {m.stage}.</p>
        <h2 className="mt-4 text-sm font-medium text-slate-300">What it will need</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-400">
          {m.needs.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
