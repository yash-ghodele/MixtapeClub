"use client";

import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  ArrowUpRight,
  Calendar,
  FileText,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mic2,
  Settings,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getClientAuth, isFirebaseClientConfigured } from "@/lib/firebase/client";

const NAV_ITEMS = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Events & RSVPs", href: "/admin/events", icon: Calendar },
  { label: "Artists", href: "/admin/artists", icon: Mic2 },
  { label: "Applications", href: "/admin/applications", icon: FileText },
  { label: "Gallery & Rights", href: "/admin/gallery", icon: ImageIcon },
  { label: "Partners & Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const configured = isFirebaseClientConfigured();
  const [checking, setChecking] = useState(
    () => pathname !== "/admin/login" && configured
  );
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    if (pathname === "/admin/login" || !configured) {
      return;
    }

    const auth = getClientAuth();
    if (!auth) {
      return;
    }

    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        setUser(null);
        setChecking(false);
        router.replace("/admin/login");
        return;
      }
      const tokenResult = await u.getIdTokenResult();
      const userRole = tokenResult.claims.role as string | undefined;
      if (!userRole || !["admin", "editor", "scanner"].includes(userRole)) {
        await signOut(auth);
        setUser(null);
        setChecking(false);
        router.replace("/admin/login?error=unauthorized");
        return;
      }
      setUser(u);
      setRole(userRole);
      setChecking(false);
    });

    return () => unsub();
  }, [configured, pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111] font-mono text-xs uppercase tracking-[0.12em] text-[#8C8982]">
        VERIFYING ADMIN SESSION...
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111] p-6">
        <div className="max-w-lg rounded-[4px] border border-[#292929] bg-[#171717] p-8">
          <p className="font-mono text-xs uppercase tracking-[0.1em] text-[#F15B36]">
            ADMIN SETUP REQUIRED
          </p>
          <h1 className="mt-2 font-heading text-2xl font-bold text-[#F1EEE7]">
            FIREBASE CLIENT NOT CONFIGURED
          </h1>
          <p className="mt-3 font-sans text-sm leading-relaxed text-[#8C8982]">
            Add your <code>NEXT_PUBLIC_FIREBASE_*</code> and{" "}
            <code>FIREBASE_ADMIN_*</code> variables to <code>.env.local</code>{" "}
            (see <code>.env.example</code>) and assign an admin role via{" "}
            <code>node scripts/set-admin-claim.mjs</code>.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/"
              className="rounded-[2px] bg-[#F15B36] px-4 py-2 font-mono text-xs uppercase tracking-[0.08em] text-[#111111]"
            >
              BACK TO SITE
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen flex-col bg-[#111111] text-[#F1EEE7] md:flex-row">
      <aside className="w-full shrink-0 border-b border-[#292929] bg-[#171717] p-4 sm:p-5 md:flex md:w-64 md:flex-col md:border-r md:border-b-0">
        <div className="flex items-center justify-between border-b border-[#292929] pb-4">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image
              src="/logos/logo-mark-dark.webp"
              alt="MIXTAPE CLUB®"
              width={36}
              height={22}
              className="h-5 w-auto"
            />
            <span className="font-heading text-sm font-bold uppercase tracking-tight">
              MIXTAPE ADMIN
            </span>
          </Link>
          <span className="rounded-[2px] bg-[#F15B36]/15 px-2 py-0.5 font-mono text-[10px] uppercase text-[#F15B36]">
            {role}
          </span>
        </div>

        <nav
          aria-label="Admin sections"
          className="mt-4 flex gap-1.5 overflow-x-auto pb-1.5 md:mt-5 md:flex-col md:gap-1 md:overflow-visible md:pb-0"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[2px] px-3 py-2 font-mono text-xs uppercase tracking-[0.06em] transition-colors ${
                  active
                    ? "bg-[#F15B36] font-medium text-[#111111]"
                    : "text-[#F1EEE7]/80 hover:bg-[#292929] hover:text-[#F1EEE7]"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-4 space-y-2 border-t border-[#292929] pt-3 md:mt-auto md:pt-4">
          <p className="truncate font-mono text-[11px] text-[#8C8982]">
            {user.email}
          </p>
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-[#F1EEE7]/80 hover:text-[#F15B36]"
            >
              <span>SITE</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={async () => {
                const auth = getClientAuth();
                if (auth) await signOut(auth);
                router.replace("/admin/login");
              }}
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase text-[#8C8982] hover:text-[#EF4444] cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
    </div>
  );
}
