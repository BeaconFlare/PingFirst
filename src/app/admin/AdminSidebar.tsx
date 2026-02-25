"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const ADMIN_STORAGE_KEY = "pingflirt-admin-sidebar-collapsed";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!mounted) return;
    const stored = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (stored !== null) setCollapsed(stored === "true");
  }, [mounted]);

  const toggle = () => {
    setCollapsed((c) => {
      const next = !c;
      if (mounted) localStorage.setItem(ADMIN_STORAGE_KEY, String(next));
      return next;
    });
  };

  const navItems = [
    { href: "/admin/bots", label: "Bots", icon: "smart_toy" },
    { href: "/admin/users", label: "Users", icon: "people" },
    { href: "/admin/conversations", label: "Conversations", icon: "chat" },
    { href: "/admin/game-settings", label: "Game Settings", icon: "sports_esports" },
  ];

  return (
    <>
      <button
        type="button"
        onClick={toggle}
        style={{ left: collapsed ? 0 : 288 }}
        className="fixed top-4 z-[100] w-10 h-10 flex items-center justify-center rounded-r-lg bg-white dark:bg-slate-800 border border-l-0 border-slate-200 dark:border-slate-700 shadow-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-all duration-300"
        aria-label={collapsed ? "Show sidebar" : "Hide sidebar"}
        title={collapsed ? "Show sidebar" : "Hide sidebar"}
      >
        <span className="material-symbols-outlined text-slate-600 dark:text-slate-300 text-xl">
          {collapsed ? "chevron_right" : "chevron_left"}
        </span>
      </button>
      <aside
        className={`h-full flex flex-col bg-white dark:bg-[#1a0c11] border-r border-slate-200 dark:border-slate-800 z-20 shrink-0 transition-all duration-300 ease-in-out overflow-hidden ${
          collapsed ? "w-0 border-r-0" : "w-72"
        }`}
      >
        <div className="w-72 flex flex-col h-full min-w-[288px]">
          <div className="p-8 pt-14">
            <Link href="/admin/bots" className="flex items-center">
              <Image
                src="/logo/pingflirt-logo.png"
                alt="PingFlirt Admin"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Admin Panel
            </p>
          </div>
          <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
          </nav>
          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/admin/auth/logout", { method: "POST" });
                window.location.href = "/admin/login";
              }}
              className="flex items-center gap-3 px-4 py-3 w-full text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors"
            >
              <span className="material-symbols-outlined">logout</span>
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
    </aside>
    </>
  );
}
