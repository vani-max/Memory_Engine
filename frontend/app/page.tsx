"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { isTokenValid } from "@/lib/auth";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    if (isTokenValid()) {
      router.replace("/dashboard");
    } else {
      router.replace("/login");
    }
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <p className="text-sm text-text-muted">Loading...</p>
    </div>
  );
}
