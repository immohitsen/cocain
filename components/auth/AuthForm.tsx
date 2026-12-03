"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Mail, Lock, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";

type Mode = "login" | "signup";

/** Supabase error strings are blunt; these read like a product wrote them. */
function friendlyError(message: string, mode: Mode) {
  const m = message.toLowerCase();
  if (m.includes("invalid login credentials"))
    return "That email and password do not match an account.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "An account with that email already exists. Try signing in instead.";
  if (m.includes("password should be at least"))
    return "Password needs to be at least 6 characters.";
  if (m.includes("email not confirmed"))
    return "Check your inbox and confirm your email before signing in.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Too many attempts. Wait a minute and try again.";
  if (m.includes("provider is not enabled"))
    return "Google sign-in is not configured yet. Use email for now.";
  return mode === "login" ? "Could not sign you in. Please try again." : "Could not create your account. Please try again.";
}

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<null | "email" | "google">(null);
  const [error, setError] = useState<string | null>(null);
  const [checkInbox, setCheckInbox] = useState(false);

  const isLogin = mode === "login";

  async function handleEmail(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setError(null);

    if (!isLogin && password.length < 8) {
      setError("Use at least 8 characters for your password.");
      return;
    }

    setBusy("email");
    const supabase = createClient();

    const result = isLogin
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}` },
        });

    if (result.error) {
      setError(friendlyError(result.error.message, mode));
      setBusy(null);
      return;
    }

    // Sign-up with email confirmation on returns a user but no session.
    if (!isLogin && !result.data.session) {
      setCheckInbox(true);
      setBusy(null);
      return;
    }

    router.push(next);
    router.refresh();
  }

  async function handleGoogle() {
    if (busy) return;
    setError(null);
    setBusy("google");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    if (error) {
      setError(friendlyError(error.message, mode));
      setBusy(null);
    }
    // on success the browser navigates to Google; nothing else to do here
  }

  if (checkInbox) {
    return (
      <div className="text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="font-serif text-2xl text-white">Confirm your email</h2>
        <p className="text-sm text-neutral-400 leading-relaxed">
          We sent a link to <span className="text-white">{email}</span>. Open it to finish
          creating your account.
        </p>
        <Link href="/login" className="inline-block text-xs font-mono text-[#FF4500] hover:text-[#FF6520]">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="font-serif text-3xl font-normal text-white">
          {isLogin ? "Welcome back" : "Create your account"}
        </h1>
        <p className="text-sm text-neutral-400">
          {isLogin
            ? "Sign in to manage your portfolio."
            : "Your resume becomes a live site in a few minutes."}
        </p>
      </div>

      <button
        type="button"
        onClick={handleGoogle}
        disabled={busy !== null}
        className="w-full flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 h-12 text-sm font-medium text-white transition-colors hover:bg-white/[0.09] disabled:opacity-50"
      >
        {busy === "google" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.44a5.5 5.5 0 0 1-2.39 3.62v3h3.86c2.26-2.09 3.58-5.17 3.58-8.86Z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.96-1.08 7.94-2.91l-3.86-3c-1.08.72-2.45 1.16-4.08 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A12 12 0 0 0 12 24Z" />
            <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 0 1 0-4.58V6.62H1.29a12 12 0 0 0 0 10.76l3.98-3.09Z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z" />
          </svg>
        )}
        <span>Continue with Google</span>
      </button>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-white/10" />
        <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">or</span>
        <span className="h-px flex-1 bg-white/10" />
      </div>

      <form onSubmit={handleEmail} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-12 pl-9 bg-[#111] border-white/12 text-white placeholder:text-neutral-600"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="password" className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
            <Input
              id="password"
              type="password"
              required
              minLength={isLogin ? undefined : 8}
              autoComplete={isLogin ? "current-password" : "new-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isLogin ? "Your password" : "At least 8 characters"}
              className="h-12 pl-9 bg-[#111] border-white/12 text-white placeholder:text-neutral-600"
            />
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-px" />
            <span>{error}</span>
          </div>
        )}

        <Button
          type="submit"
          disabled={busy !== null}
          className="w-full h-12 rounded-xl bg-[#FF4500] hover:bg-[#FF5514] text-white text-sm font-semibold disabled:opacity-50"
        >
          {busy === "email" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>{isLogin ? "Sign in" : "Create account"}</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </>
          )}
        </Button>
      </form>

      <p className="text-center text-xs text-neutral-500">
        {isLogin ? (
          <>
            New here?{" "}
            <Link href="/signup" className="text-[#FF4500] hover:text-[#FF6520]">
              Create an account
            </Link>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <Link href="/login" className="text-[#FF4500] hover:text-[#FF6520]">
              Sign in
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
