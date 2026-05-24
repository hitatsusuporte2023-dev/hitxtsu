import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen px-6 py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="glass rounded-3xl p-8">
          <p className="text-xs uppercase tracking-[0.35em] text-rose-200/70">Neo Profile Engine</p>
          <h1 className="neon-text mt-3 text-4xl font-bold uppercase tracking-[0.2em] sm:text-6xl">HITXTSU Platform</h1>
          <p className="mt-4 max-w-2xl text-rose-100/80">
            Plataforma de perfis premium inspirada em guns.lol com editor visual em tempo real, background cinematico, audio e efeitos 3D.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/login" className="rounded-xl border border-rose-300/40 bg-rose-600/30 px-5 py-2 font-semibold uppercase tracking-[0.15em] hover:bg-rose-500/40">Entrar</Link>
            <Link href="/register" className="rounded-xl border border-rose-300/30 px-5 py-2 font-semibold uppercase tracking-[0.15em] hover:bg-white/10">Criar conta</Link>
            <Link href="/dashboard" className="rounded-xl border border-rose-300/30 px-5 py-2 font-semibold uppercase tracking-[0.15em] hover:bg-white/10">Dashboard</Link>
          </div>
        </header>
      </div>
    </main>
  );
}
