"use client";

import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const configured = isFirebaseClientConfigured();

  async function handleEmailSignIn(e: React.FormEvent) {
    e.preventDefault();
    const auth = getClientAuth();
    if (!auth) {
      setError("Firebase Client keys are not configured in .env.local.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/admin");
    } catch {
      setError("Invalid credentials or insufficient permissions.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignIn() {
    const auth = getClientAuth();
    if (!auth) {
      setError("Firebase Client keys are not configured in .env.local.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      router.replace("/admin");
    } catch {
      setError("Google sign-in failed or was cancelled.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#15191A] p-5">
      <div className="w-full max-w-md rounded-[4px] border border-[#343B3F] bg-[#1C2124] p-6 sm:p-8">
        <div className="flex items-center gap-3 border-b border-[#343B3F] pb-5">
          <Image
            src="/logos/logo-mark-dark.webp"
            alt="MIXTAPE CLUB"
            width={40}
            height={25}
            className="h-6 w-auto"
          />
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F6C83B]">
              PROTECTED WORKSPACE
            </p>
            <h1 className="font-display text-xl font-bold uppercase text-[#FFF7EE]">
              MIXTAPE CLUB ADMIN
            </h1>
          </div>
        </div>

        {!configured && (
          <div className="mt-5 rounded-[2px] border border-[#F6C83B]/40 bg-[#F6C83B]/10 p-3.5 text-xs text-[#FFF7EE]">
            Configure <code>NEXT_PUBLIC_FIREBASE_*</code> in{" "}
            <code>.env.local</code> to enable staff sign-in.
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-[2px] border border-[#EF4444]/40 bg-[#EF4444]/10 p-3 text-sm text-[#FCA5A5]">
            {error}
          </div>
        )}

        <form onSubmit={handleEmailSignIn} className="mt-6 space-y-4">
          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Staff Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3.5 py-2.5 text-base text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none"
            />
          </div>

          <div>
            <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#A3A9AD]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-[2px] border border-[#343B3F] bg-[#343B3F] px-3.5 py-2.5 text-base text-[#FFF7EE] focus:border-[#F6C83B] focus:outline-none"
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full" size="lg">
            {loading ? "SIGNING IN..." : "SIGN IN"}
          </Button>
        </form>

        <div className="mt-4">
          <Button
            type="button"
            variant="secondary"
            disabled={loading}
            onClick={handleGoogleSignIn}
            className="w-full"
          >
            CONTINUE WITH GOOGLE
          </Button>
        </div>

        <p className="mt-6 text-center font-mono text-[11px] text-[#A3A9AD]">
          <Link href="/" className="hover:text-[#F6C83B]">
            ← RETURN TO PUBLIC SITE
          </Link>
        </p>
      </div>
    </div>
  );
}
