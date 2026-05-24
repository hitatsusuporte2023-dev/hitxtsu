import Link from "next/link";
import { AuthForm } from "@/components/AuthForm";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md space-y-4">
        <AuthForm mode="login" />
        <p className="text-center text-sm text-rose-100/75">
          Ainda nao tem conta? <Link href="/register" className="text-rose-300">Registre-se</Link>
        </p>
      </div>
    </main>
  );
}
