"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient, hasSupabase } from "@/lib/supabase/browser";
import { useEffect, useState } from "react";

export default function NavBar() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!hasSupabase) return;
    const supabase = createClient()!;
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });
  }, []);

  async function handleSignOut() {
    if (!hasSupabase) return;
    const supabase = createClient()!;
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <nav className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold text-zinc-900">
            Lead Hub
          </Link>
          <div className="hidden gap-4 text-sm sm:flex">
            <Link href="/leads" className="text-zinc-600 hover:text-zinc-900">
              Leads
            </Link>
            <Link href="/pipeline" className="text-zinc-600 hover:text-zinc-900">
              Pipeline
            </Link>
            <Link href="/follow-ups" className="text-zinc-600 hover:text-zinc-900">
              Follow-ups
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          {email && (
            <span className="hidden text-zinc-500 sm:inline">{email}</span>
          )}
          {hasSupabase && (
            <button
              onClick={handleSignOut}
              className="rounded-md border border-zinc-300 px-3 py-1 text-zinc-600 hover:bg-zinc-50"
            >
              Sign out
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
