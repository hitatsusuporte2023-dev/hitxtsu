"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { ProfileSettings } from "@/types/profile";
import { CustomizerPanel } from "@/components/dashboard/CustomizerPanel";
import { LivePreview } from "@/components/dashboard/LivePreview";

interface Props {
  initial: ProfileSettings;
  analytics: {
    visits: number;
    avgDuration: number;
    topReferrer: string;
  };
}

export function DashboardClient({ initial, analytics }: Props) {
  const supabase = createSupabaseBrowserClient();
  const router = useRouter();
  const [settings, setSettings] = useState<ProfileSettings>(initial);
  const [saving, setSaving] = useState(false);

  const publicUrl = useMemo(() => `/u/${settings.username}`, [settings.username]);

  async function saveSettings() {
    setSaving(true);
    const payload = {
      ...settings,
      updated_at: new Date().toISOString()
    };

    const { error } = await supabase.from("profile_settings").upsert(payload, { onConflict: "user_id" });
    setSaving(false);

    if (!error) {
      router.refresh();
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen p-4 sm:p-8">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-4 xl:grid-cols-[320px_1fr]">
        <aside className="glass h-fit rounded-3xl p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-200/70">dashboard</p>
          <h1 className="neon-text mt-2 text-2xl font-bold uppercase tracking-[0.16em]">Customize</h1>
          <p className="mt-2 text-sm text-rose-100/75">Editor visual premium em tempo real.</p>
          <div className="mt-4 space-y-2 text-xs uppercase tracking-[0.15em] text-rose-100/80">
            <div className="rounded-xl border border-rose-300/25 bg-black/30 p-2">visitas: {analytics.visits}</div>
            <div className="rounded-xl border border-rose-300/25 bg-black/30 p-2">tempo medio: {analytics.avgDuration}s</div>
            <div className="rounded-xl border border-rose-300/25 bg-black/30 p-2">origem top: {analytics.topReferrer}</div>
          </div>
          <div className="mt-4 space-y-2">
            <Link href={publicUrl} className="block rounded-xl border border-rose-300/30 bg-rose-600/30 px-3 py-2 text-center text-xs font-semibold uppercase tracking-[0.14em] hover:bg-rose-500/40">Abrir perfil</Link>
            <button onClick={logout} className="w-full rounded-xl border border-rose-300/30 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] hover:bg-white/10">Sair</button>
          </div>
        </aside>

        <section className="grid grid-cols-1 gap-4 2xl:grid-cols-[430px_1fr]">
          <CustomizerPanel settings={settings} onChange={setSettings} onSave={saveSettings} saving={saving} />
          <LivePreview settings={settings} />
        </section>
      </div>
    </main>
  );
}
