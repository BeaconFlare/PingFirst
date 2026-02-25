"use client";

import MainSidebar from "./MainSidebar";

export default function MainLayoutShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased">
      <MainSidebar />
      <main className="flex-1 flex flex-col min-w-0 min-h-0 overflow-y-auto">
        {children}
      </main>
    </div>
  );
}
