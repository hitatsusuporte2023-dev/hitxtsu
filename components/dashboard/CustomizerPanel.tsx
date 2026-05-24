"use client";

import { ChangeEvent } from "react";
import { ProfileSettings } from "@/types/profile";

interface Props {
  settings: ProfileSettings;
  onChange: (next: ProfileSettings) => void;
  onSave: () => Promise<void>;
  saving: boolean;
}

export function CustomizerPanel({ settings, onChange, onSave, saving }: Props) {
  const update = <K extends keyof ProfileSettings>(key: K, value: ProfileSettings[K]) => {
    onChange({ ...settings, [key]: value });
  };

  const updateTheme = (patch: Partial<ProfileSettings["theme"]>) => {
    onChange({ ...settings, theme: { ...settings.theme, ...patch } });
  };

  const updateAudio = (patch: Partial<ProfileSettings["audio"]>) => {
    onChange({ ...settings, audio: { ...settings.audio, ...patch } });
  };

  const updateEffects = (patch: Partial<ProfileSettings["effects"]>) => {
    onChange({ ...settings, effects: { ...settings.effects, ...patch } });
  };

  const updateSocial = (index: number, value: string) => {
    const next = [...settings.social_links];
    next[index] = { ...next[index], url: value };
    onChange({ ...settings, social_links: next });
  };

  const updateMediaByFile = async (event: ChangeEvent<HTMLInputElement>, kind: "avatar" | "banner" | "background" | "music") => {
    const file = event.target.files?.[0];
    if (!file) return;
    const localUrl = URL.createObjectURL(file);
    if (kind === "avatar") update("avatar_url", localUrl);
    if (kind === "banner") update("banner_url", localUrl);
    if (kind === "background") updateTheme({ backgroundUrl: localUrl });
    if (kind === "music") updateAudio({ trackUrl: localUrl });
  };

  return (
    <div className="space-y-5">
      <section className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">Perfil</h3>
        <div className="mt-3 grid gap-3">
          <Input label="Nickname" value={settings.nickname} onChange={(v) => update("nickname", v)} />
          <Input label="Descricao" value={settings.description} onChange={(v) => update("description", v)} />
          <Input label="Localizacao" value={settings.location} onChange={(v) => update("location", v)} />
          <Input label="Status" value={settings.status_text} onChange={(v) => update("status_text", v)} />
          <Input label="Avatar URL" value={settings.avatar_url} onChange={(v) => update("avatar_url", v)} />
          <input type="file" accept="image/*" onChange={(e) => updateMediaByFile(e, "avatar")} className="text-xs" />
          <Input label="Banner URL" value={settings.banner_url} onChange={(v) => update("banner_url", v)} />
          <input type="file" accept="image/*" onChange={(e) => updateMediaByFile(e, "banner")} className="text-xs" />
          <Input label="Badges (separadas por virgula)" value={settings.badges.join(", ")} onChange={(v) => update("badges", v.split(",").map((x) => x.trim()).filter(Boolean))} />
        </div>
      </section>

      <section className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">Links sociais</h3>
        <div className="mt-3 grid gap-2">
          {settings.social_links.map((social, index) => (
            <Input key={social.label} label={social.label} value={social.url} onChange={(v) => updateSocial(index, v)} />
          ))}
        </div>
      </section>

      <section className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">Background</h3>
        <div className="mt-3 grid gap-3">
          <label className="text-xs uppercase tracking-[0.16em]">Tipo de fundo</label>
          <select value={settings.theme.backgroundType} onChange={(e) => updateTheme({ backgroundType: e.target.value as "video" | "image" })} className="rounded-xl border border-rose-300/25 bg-black/40 px-3 py-2">
            <option value="video">Video</option>
            <option value="image">Imagem</option>
          </select>
          <Input label="URL do fundo" value={settings.theme.backgroundUrl} onChange={(v) => updateTheme({ backgroundUrl: v })} />
          <input type="file" accept="image/*,video/*" onChange={(e) => updateMediaByFile(e, "background")} className="text-xs" />
          <Range label="Opacity" value={settings.theme.backgroundOpacity} min={0} max={1} step={0.01} onChange={(v) => updateTheme({ backgroundOpacity: v })} />
          <Range label="Blur" value={settings.theme.backgroundBlur} min={0} max={20} step={1} onChange={(v) => updateTheme({ backgroundBlur: v })} />
          <label className="text-xs uppercase tracking-[0.16em]">Overlay color</label>
          <input type="color" value={settings.theme.overlayColor} onChange={(e) => updateTheme({ overlayColor: e.target.value })} className="h-10 w-full rounded-xl border border-rose-300/25 bg-black/40" />
          <Range label="Glow" value={settings.theme.glowIntensity} min={0} max={100} step={1} onChange={(v) => updateTheme({ glowIntensity: v })} />
        </div>
      </section>

      <section className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">Audio</h3>
        <div className="mt-3 grid gap-3">
          <Input label="URL da musica" value={settings.audio.trackUrl} onChange={(v) => updateAudio({ trackUrl: v })} />
          <input type="file" accept="audio/*" onChange={(e) => updateMediaByFile(e, "music")} className="text-xs" />
          <Range label="Volume" value={settings.audio.volume} min={0} max={1} step={0.01} onChange={(v) => updateAudio({ volume: v })} />
          <Range label="Fade in (ms)" value={settings.audio.fadeInMs} min={0} max={5000} step={100} onChange={(v) => updateAudio({ fadeInMs: v })} />
          <Toggle label="Autoplay" checked={settings.audio.autoplay} onChange={(v) => updateAudio({ autoplay: v })} />
          <Toggle label="Loop" checked={settings.audio.loop} onChange={(v) => updateAudio({ loop: v })} />
        </div>
      </section>

      <section className="glass rounded-2xl p-4">
        <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-200">Efeitos</h3>
        <div className="mt-3 grid gap-3">
          <Range label="Particulas" value={settings.effects.particles} min={0} max={200} step={1} onChange={(v) => updateEffects({ particles: v })} />
          <Range label="Blur geral" value={settings.effects.blur} min={0} max={20} step={1} onChange={(v) => updateEffects({ blur: v })} />
          <Range label="Glitch" value={settings.effects.glitch} min={0} max={40} step={1} onChange={(v) => updateEffects({ glitch: v })} />
          <Range label="Transparencia" value={settings.effects.transparency} min={10} max={90} step={1} onChange={(v) => updateEffects({ transparency: v })} />
          <Toggle label="Cursor customizado" checked={settings.effects.customCursor} onChange={(v) => updateEffects({ customCursor: v })} />
        </div>
      </section>

      <button onClick={onSave} disabled={saving} className="w-full rounded-xl border border-rose-300/30 bg-rose-600/35 px-4 py-3 text-sm font-bold uppercase tracking-[0.14em] hover:bg-rose-500/45 disabled:opacity-60">
        {saving ? "Salvando..." : "Salvar configuracoes"}
      </button>
    </div>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="text-xs uppercase tracking-[0.16em] text-rose-100/85">
      {label}
      <input value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-xl border border-rose-300/25 bg-black/40 px-3 py-2 text-sm normal-case tracking-normal" />
    </label>
  );
}

function Range({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (value: number) => void }) {
  return (
    <label className="text-xs uppercase tracking-[0.16em] text-rose-100/85">
      {label}: {value}
      <input className="range mt-2" type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex items-center justify-between rounded-xl border border-rose-300/25 bg-black/30 px-3 py-2 text-xs uppercase tracking-[0.16em]">
      {label}
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}
