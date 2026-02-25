"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import UserBalance from "./UserBalance";
import UserAuthNav from "./UserAuthNav";
import PlayGameModal from "./PlayGameModal";

const STORAGE_KEY = "pingflirt-sidebar-collapsed";

const navItems = [
  { href: "/", label: "Profiles", icon: "person_search" },
  { href: "/conversations", label: "Conversations", icon: "forum" },
  { href: "/matches", label: "My Matches", icon: "people" },
  { href: "/settings", label: "Settings", icon: "settings" },
];

export default function MainSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [playGameOpen, setPlayGameOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) setCollapsed(stored === "true");
  }, [mounted]);

  const toggle = () => {
    setCollapsed((c) => {
      const next = !c;
      if (mounted) localStorage.setItem(STORAGE_KEY, String(next));
      return next;
    });
  };

  return (
    <>
      {/* Toggle button - always visible, moves with sidebar edge */}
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

      {/* Sidebar */}
      <aside
        className={`h-full flex flex-col bg-white dark:bg-[#1a0c11] border-r border-slate-200 dark:border-slate-800 z-20 shrink-0 transition-all duration-300 ease-in-out overflow-hidden ${
          collapsed ? "w-0 border-r-0" : "w-72"
        }`}
      >
        <div className="w-72 flex flex-col h-full min-w-[288px]">
          <div className="p-8 pt-14">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo/pingflirt-logo.png"
                alt="PingFlirt"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
              />
            </Link>
          </div>
          <div className="px-6 mb-8">
            <UserBalance />
          </div>
          <nav className="flex-1 px-4 space-y-2">
            {navItems.slice(0, 2).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "active-nav"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => setPlayGameOpen(true)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl w-full text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              <span className="material-symbols-outlined">favorite</span>
              <span className="font-medium">Play Game</span>
            </button>
            {navItems.slice(2).map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? "active-nav"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                  }`}
                >
                  <span className="material-symbols-outlined">
                    {item.icon}
                  </span>
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <PlayGameModal
            isOpen={playGameOpen}
            onClose={() => setPlayGameOpen(false)}
          />
          <UserAuthNav />
        </div>
      </aside>
    </>
  );
}
