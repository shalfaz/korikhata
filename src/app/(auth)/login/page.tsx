"use client";

import { FormEvent, Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { Loader2 } from "lucide-react";

function LoginForm() {
  const searchParams = useSearchParams();
  const rawCallbackUrl = searchParams.get("callbackUrl") || "/";
  const callbackUrl = rawCallbackUrl.startsWith("/") ? rawCallbackUrl : "/";
  const setupDone = searchParams.get("setup") === "1";

  const [mode, setMode] = useState<"company" | "platform">("company");
  const [companyCode, setCompanyCode] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        companyCode: mode === "platform" ? "PLATFORM" : companyCode.trim().toUpperCase(),
        identifier: identifier.trim(),
        password,
        redirect: false,
      });

      if (!result || result.error || !result.ok) {
        setError(result?.error || "Invalid credentials.");
        setLoading(false);
        return;
      }

      window.location.assign(
        mode === "platform" ? "/platform-admin" : callbackUrl
      );
    } catch {
      setError("Unable to sign in right now. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-[#0F2544]">
          {mode === "platform" ? "Platform Admin Sign-In" : "Sign in"}
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          {mode === "platform"
            ? "Sign in with your KoriKhata root administrator credentials."
            : "Enter your Company Code and Employee ID or Email."}
        </p>
      </div>

      {setupDone && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          Platform Super Admin initialized. Switch to Platform Admin Sign-In below.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {mode === "company" && (
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Company Code
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={companyCode}
                onChange={(e) => setCompanyCode(e.target.value.toUpperCase())}
                placeholder="Company Code"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm font-medium uppercase tracking-wide text-slate-900 placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 outline-none transition focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15"
              />
            </div>
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            {mode === "platform" ? "Admin Email" : "Employee ID or Email"}
          </label>
          <div className="relative">
            <input
              type="text"
              required
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Employee ID or Email"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Password
          </label>
          <div className="relative">
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/15"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F2544] py-3 text-sm font-medium text-white shadow-sm transition hover:bg-[#10B981] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          Sign in
        </button>
      </form>

      <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
        <button
          type="button"
          onClick={() => {
            setMode(mode === "company" ? "platform" : "company");
            setError(null);
          }}
          className="font-medium text-slate-500 transition hover:text-[#0F2544]"
        >
          {mode === "company" ? "Platform Admin login" : "Back to Company login"}
        </button>

        <Link
          href="/register"
          className="font-medium text-[#0F2544] transition hover:text-[#10B981] hover:underline"
        >
          Onboard company
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-10 text-slate-400">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
