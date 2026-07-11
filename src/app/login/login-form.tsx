"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { api } from "@/lib/client-api";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      router.push(next);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell flex min-h-screen bg-[#fff9f0]">
      <div className="hidden flex-1 flex-col justify-between bg-[#00342b] p-12 text-white lg:flex">
        <Link href="/" className="flex items-center gap-3 transition hover:opacity-90">
          <img src="/brand/swagatos-icon-light.svg" alt="SwagatOS" className="h-10 w-10" />
          <span className="font-serif text-2xl font-bold">SwagatOS</span>
        </Link>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#fed65b]">Hotel operations, calmly connected</p>
          <h1 className="max-w-lg text-4xl font-bold leading-tight">
            Your hotel operations command center
          </h1>
          <p className="mt-5 max-w-md leading-7 text-[#94d3c1]">
            Bookings, inventory, payments, receipts, and WhatsApp guest enquiries — managed from one place.
          </p>
        </div>
        <p className="text-sm text-[#94d3c1]">Built for independent Indian hotels</p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-md rounded-lg border border-[#e0d7c6] bg-white p-7 shadow-[0_12px_32px_rgba(0,52,43,0.08)] sm:p-9">
          <Link href="/" className="mb-8 inline-block transition hover:opacity-80 lg:hidden">
            <img src="/brand/swagatos-logo-light.svg" alt="SwagatOS" className="h-8" />
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">Welcome back</p>
          <h2 className="mt-2 text-3xl font-bold text-[#00342b]">Log in to your hotel</h2>
          <p className="mt-1 text-sm text-muted">Access your hotel dashboard</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <p className="rounded-md border border-danger/30 bg-[#fde7e7] px-3 py-2 text-sm text-[#9b2c2c]">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="font-medium text-primary hover:underline">
              Create one
            </Link>
          </p>
          <p className="mt-2 text-center text-sm text-muted">
            <Link href="/" className="font-medium text-primary hover:underline">
              Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
