"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function UserAuthNav() {
  const [user, setUser] = useState<{ name: string; credits: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  }

  if (loading) {
    return (
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="h-12 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />
      </div>
    );
  }

  return (
    <div className="p-4 border-t border-slate-100 dark:border-slate-800">
      {user ? (
        <>
          <div className="px-4 py-2 mb-2">
            <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
              {user.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              ✨ {user.credits} Sparks
            </p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-medium">Logout</span>
          </button>
        </>
      ) : (
        <Link
          href="/login"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined">login</span>
          <span className="font-medium">Login</span>
        </Link>
      )}
    </div>
  );
}

