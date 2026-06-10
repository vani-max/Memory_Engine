"use client";

import { useRouter } from "next/navigation";
import AuthForm from "@/components/AuthForm";
import { register } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();

  async function handleRegister(email: string, password: string) {
    await register(email, password);
    router.push("/login?registered=true");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <AuthForm mode="register" onSubmit={handleRegister} />
    </main>
  );
}
