"use client";

import { useUser } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  const { user, isLoaded } = useUser();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-text-muted">Loading...</p>
      </div>
    );
  }

  const fullName =
    user?.fullName ||
    user?.firstName ||
    user?.emailAddresses[0]?.emailAddress;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight text-text-primary">
            Memory Engine
          </h1>
          <p className="mt-2 text-text-muted">Welcome, {fullName}</p>
        </div>

        <div className="rounded-2xl bg-surface p-10">
          <p className="text-center text-text-muted">
            Your memory is empty. Document upload coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}
