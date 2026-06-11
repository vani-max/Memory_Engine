import { SignUp } from "@clerk/nextjs";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <SignUp
        routing="path"
        path="/register"
        signInUrl="/login"
        appearance={{
          variables: {
            colorBackground: "#13131A",
            colorInputBackground: "#0A0A0F",
            colorPrimary: "#6C63FF",
            colorText: "#F0F0F5",
            colorTextSecondary: "#6B6B7A",
          },
          elements: {
            card: "bg-surface shadow-none border border-white/5",
          },
        }}
      />
    </main>
  );
}
