"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { api } from "@/lib/client-api";

export default function RegisterForm() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hotelName, setHotelName] = useState("");
  const [hotelLocation, setHotelLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name,
          email,
          password,
          hotelName,
          hotelLocation: hotelLocation || undefined,
          phone: phone || undefined,
        }),
      });
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed");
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
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-[#fed65b]">Your command center starts here</p>
          <h1 className="max-w-lg text-4xl font-bold leading-tight">Set up your hotel workspace</h1>
          <p className="mt-5 max-w-md leading-7 text-[#94d3c1]">
            Create your account and property profile to start managing bookings, inventory, payments, and guest enquiries.
          </p>
        </div>
        <p className="text-sm text-[#94d3c1]">One account per property to get started</p>
      </div>

      <div className="flex flex-1 items-center justify-center p-6 lg:p-10">
        <div className="w-full max-w-md rounded-lg border border-[#e0d7c6] bg-white p-7 shadow-[0_12px_32px_rgba(0,52,43,0.08)] sm:p-9">
          <Link href="/" className="mb-8 inline-block transition hover:opacity-80 lg:hidden">
            <img src="/brand/swagatos-logo-light.svg" alt="SwagatOS" className="h-8" />
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#29695b]">New property</p>
          <h2 className="mt-2 text-3xl font-bold text-[#00342b]">Create your account</h2>
          <p className="mt-1 text-sm text-muted">Register your hotel on SwagatOS</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <Label htmlFor="name">Your name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoComplete="name"
              />
            </div>
            <div>
              <Label htmlFor="email">Work email</Label>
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
                minLength={6}
                autoComplete="new-password"
              />
            </div>
            <div>
              <Label htmlFor="hotelName">Hotel / property name</Label>
              <Input
                id="hotelName"
                value={hotelName}
                onChange={(e) => setHotelName(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="hotelLocation">Location (optional)</Label>
              <Input
                id="hotelLocation"
                value={hotelLocation}
                onChange={(e) => setHotelLocation(e.target.value)}
                placeholder="Jaipur, Rajasthan"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                autoComplete="tel"
              />
            </div>

            {error && (
              <p className="rounded-md border border-danger/30 bg-[#fde7e7] px-3 py-2 text-sm text-[#9b2c2c]">
                {error}
              </p>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account…" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
