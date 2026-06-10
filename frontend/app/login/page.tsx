"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import AuthForm from "@/components/AuthForm";
import { login } from "@/lib/api";
import { setToken } from "@/lib/auth";

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered") === "true";

  async function handleLogin(email: string, password: string) {
    const data = await login(email, password);
    setToken(data.access_token);
    router.push("/dashboard");
  }

  return (
    <AuthForm
      mode="login"
      onSubmit={handleLogin}
      successMessage={registered ? "Account created. Please log in." : undefined}
    />
  );
}

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <Suspense fallback={<div className="text-sm text-text-muted">Loading...</div>}>
        <LoginContent />
      </Suspense>
    </main>
  );
}
