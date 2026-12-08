import { supabaseConfigured } from "@/lib/supabase/env";
import { getUser } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const user = await getUser();
  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Settings</h1>

      <section className="glass rounded-2xl p-5">
        <h2 className="font-medium">Account</h2>
        <p className="mt-2 text-sm text-slate-300">
          {user ? `Signed in as ${user.email}` : supabaseConfigured ? "Not signed in." : "Sign-in is off until Supabase is connected."}
        </p>
      </section>

      <section className="glass rounded-2xl p-5">
        <h2 className="font-medium">Connections</h2>
        <ul className="mt-2 space-y-1 text-sm text-slate-300">
          <li>Supabase: {supabaseConfigured ? "connected" : "not connected"}</li>
        </ul>
        <p className="mt-3 text-sm text-slate-400">
          Providers, usage limits, memory controls and approvals arrive in Stage 10.
        </p>
      </section>
    </div>
  );
}
