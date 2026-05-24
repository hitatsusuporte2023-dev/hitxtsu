import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="register" />
        <p className="text-center text-sm text-rose-100/75">
          Ja possui conta? <Link href="/login" className="text-rose-300">Entrar</Link>
        </p>
      </div>
    </main>
  );
}
