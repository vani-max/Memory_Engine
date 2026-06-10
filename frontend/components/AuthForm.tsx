"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

interface AuthFormProps {
  mode: "login" | "register";
  onSubmit: (email: string, password: string) => Promise<void>;
  successMessage?: string;
}

export default function AuthForm({ mode, onSubmit, successMessage }: AuthFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";
  const title = isLogin ? "Sign in" : "Create account";
  const submitLabel = isLogin ? "Sign in" : "Create account";
  const alternateHref = isLogin ? "/register" : "/login";
  const alternateText = isLogin ? "Create an account" : "Sign in instead";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await onSubmit(email, password);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="mb-10 text-center">
        <h1 className="text-2xl font-semibold tracking-tight text-text-primary">
          Memory Engine
        </h1>
        <p className="mt-2 text-sm text-text-muted">{title}</p>
      </div>

      <div className="rounded-2xl bg-surface p-8">
        {successMessage && (
          <div className="mb-6 rounded-lg bg-primary/10 px-4 py-3 text-sm text-primary">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-text-muted">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg bg-background px-4 py-3 text-sm text-text-primary outline-none ring-1 ring-white/5 transition focus:ring-primary/50"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-text-muted">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              minLength={8}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg bg-background px-4 py-3 text-sm text-text-primary outline-none ring-1 ring-white/5 transition focus:ring-primary/50"
              placeholder="At least 8 characters"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Please wait..." : submitLabel}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-text-muted">
          <Link href={alternateHref} className="text-primary transition hover:text-primary/80">
            {alternateText}
          </Link>
        </p>
      </div>
    </div>
  );
}
