"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

type Mode = "login" | "register";

export function AuthForm({ mode }: { mode: Mode }) {
  const supabase = createSupabaseBrowserClient();
  const router = useRouter();
  const params = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "").trim();
    const username = String(formData.get("username") || "").trim();

    if (mode === "register") {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username
          }
        }
      });
      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }
      router.push("/dashboard");
      router.refresh();
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    if (signInError) {
      setError(signInError.message);
      setLoading(false);
      return;
    }

    const next = params.get("next") || "/dashboard";
    router.push(next);
    router.refresh();
  }

  async function oauth(provider: "discord" | "google") {
    setLoading(true);
    setError(null);
    const redirectTo = `${window.location.origin}/dashboard`;
    const { error: oauthError } = await supabase.auth.signInWithOAuth({ provider, options: { redirectTo } });
    if (oauthError) {
      setError(oauthError.message);
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass mx-auto flex w-full max-w-md flex-col gap-4 rounded-3xl p-7">
      <h1 className="neon-text text-3xl font-bold uppercase tracking-[0.2em]">{mode === "login" ? "Entrar" : "Registrar"}</h1>
      {mode === "register" && (
        <label className="text-sm">
          Username publico
          <input name="username" required className="mt-1 w-full rounded-xl border border-rose-300/30 bg-black/35 px-3 py-2" placeholder="hitxtsu" />
        </label>
      )}
      <label className="text-sm">
        E-mail
        <input name="email" type="email" required className="mt-1 w-full rounded-xl border border-rose-300/30 bg-black/35 px-3 py-2" />
      </label>
      <label className="text-sm">
        Senha
        <input name="password" type="password" required className="mt-1 w-full rounded-xl border border-rose-300/30 bg-black/35 px-3 py-2" />
      </label>

      <button disabled={loading} className="rounded-xl border border-rose-300/30 bg-rose-600/35 px-4 py-2 font-semibold uppercase tracking-[0.15em] hover:bg-rose-500/45 disabled:opacity-60">
        {loading ? "Processando..." : mode === "login" ? "Acessar" : "Criar conta"}
      </button>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button type="button" disabled={loading} onClick={() => oauth("discord")} className="rounded-xl border border-rose-300/30 px-3 py-2 text-sm uppercase tracking-[0.12em] hover:bg-white/10">Discord</button>
        <button type="button" disabled={loading} onClick={() => oauth("google")} className="rounded-xl border border-rose-300/30 px-3 py-2 text-sm uppercase tracking-[0.12em] hover:bg-white/10">Google</button>
      </div>

      {error && <p className="text-sm text-rose-300">{error}</p>}
    </form>
  );
}
