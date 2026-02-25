"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function UserBalance() {
  const [user, setUser] = useState<{ credits: number } | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = (silent = false) => {
    if (!silent) setLoading(true);
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ credits?: number }>).detail;
      if (detail?.credits !== undefined) {
        setUser((prev) => (prev ? { ...prev, credits: detail.credits! } : null));
      } else {
        fetchUser(true);
      }
    };
    window.addEventListener("pingflirt:credits-updated", handler);
    return () => window.removeEventListener("pingflirt:credits-updated", handler);
  }, []);

  if (loading) {
    return (
      <div className="bg-primary/10 dark:bg-primary/20 border border-primary/20 p-4 rounded-xl">
        <div className="h-10 animate-pulse rounded bg-primary/20" />
      </div>
    );
  }

  return (
    <Link
      href={user ? "#" : "/login"}
      className="bg-primary/10 dark:bg-primary/20 border border-primary/20 p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-primary/20 transition-colors"
    >
      <div className="flex flex-col">
        <span className="text-xs font-semibold text-primary uppercase tracking-wider">
          Your Balance
        </span>
        <p className="text-slate-900 dark:text-white font-bold text-lg">
          {user ? `✨ ${user.credits} Sparks` : "✨ Login to see sparks"}
        </p>
      </div>
      <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
        add_circle
      </span>
    </Link>
  );
}
