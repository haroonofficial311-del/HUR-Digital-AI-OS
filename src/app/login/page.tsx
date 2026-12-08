"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { getBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    const supabase = getBrowserClient();
    if (!supabase) {
      setMessage("Supabase is not connected yet. Add the project URL and public key, then reload.");
      return;
    }
    setBusy(true);
    if (mode === "signup") {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      setBusy(false);
      if (error) return setMessage(error.message);
      if (data.session) {
        router.push("/");
        router.refresh();
      } else {
        setMessage("Account created. Open the confirmation email, tap the link, then sign in.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMessage(error.message);
      router.push("/");
      router.refresh();
    }
  }

  const input = "w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-volt";

  return (
    <div className="glass w-full max-w-sm rounded-3xl p-6">
      <div className="brain-pulse mb-5 grid h-14 w-14 place-items-center rounded-full bg-volt-plasma font-semibold">HUR</div>
      <h1 className="text-xl font-semibold">{mode === "signin" ? "Sign in" : "Create account"}</h1>
      <form onSubmit={submit} className="mt-5 space-y-3">
        <label className="block text-sm">
          Email
          <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${input} mt-1`} />
        </label>
        <label className="block text-sm">
          Password
          <input
            type="password"
            required
            minLength={8}
            autoComplete={mode === "signin" ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${input} mt-1`}
          />
        </label>
        {mode === "signup" && <p className="text-xs text-slate-400">Use at least 8 characters.</p>}
        <button disabled={busy} className="w-full rounded-xl bg-volt-plasma py-3 text-sm font-semibold disabled:opacity-60">
          {busy ? "Please wait" : mode === "signin" ? "Sign in" : "Create account"}
        </button>
      </form>
      {message && <p role="status" className="mt-4 text-sm text-slate-200">{message}</p>}
      <button
        onClick={() => {
          setMode(mode === "signin" ? "signup" : "signin");
          setMessage("");
        }}
        className="mt-5 text-sm text-volt"
      >
        {mode === "signin" ? "New here? Create an account" : "Have an account? Sign in"}
      </button>
    </div>
  );
}
