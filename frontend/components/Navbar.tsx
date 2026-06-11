"use client";

import { UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <header className="border-b border-white/5">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-sm font-semibold tracking-wide text-text-primary">
          Memory Engine
        </span>
        <UserButton afterSignOutUrl="/login" />
      </div>
    </header>
  );
}
