"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/Toast";

export default function AdminLoginPage() {
  const router = useRouter();
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Login failed";
        setError(msg);
        toast.error(msg);
        return;
      }
      toast.success("Welcome, admin");
      router.push("/admin/bots");
      router.refresh();
    } catch {
      const msg = "Login failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display min-h-screen flex items-center justify-center p-4">
      <div className="soft-blob -top-20 -right-20" />
      <div className="soft-blob -bottom-20 -left-20" />
      <div className="relative w-full max-w-[440px] flex flex-col gap-8 py-12 px-6 sm:px-10 bg-white/60 dark:bg-[#2d161d]/60 rounded-xl shadow-2xl shadow-primary/5 border border-white/40 glass-effect">
        <div className="flex flex-col items-center gap-3 text-center">
          <Image
            src="/logo/pingflirt-logo.png"
            alt="PingFlirt"
            width={200}
            height={56}
            className="h-14 w-auto object-contain"
            priority
          />
          <p className="text-[#8a606e] dark:text-[#c4a1ac] text-sm font-medium">
            Admin Panel
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-5">
          {error && (
            <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm">
              <span className="material-symbols-outlined text-lg">error</span>
              {error}
            </div>
          )}
          <div className="flex flex-col gap-2">
            <label className="text-[#181113] dark:text-white text-sm font-semibold ml-4">
              Email
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-[#8a606e] text-xl group-focus-within:text-primary transition-colors">
                  mail
                </span>
              </div>
              <input
                className="w-full h-[56px] pl-12 pr-4 bg-white dark:bg-[#3d1f28] border-2 border-[#e6dbdf] dark:border-[#4d2934] rounded-full text-[#181113] dark:text-white placeholder:text-[#8a606e]/50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-base"
                placeholder="admin@pingflirt.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[#181113] dark:text-white text-sm font-semibold ml-4">
              Password
            </label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-[#8a606e] text-xl group-focus-within:text-primary transition-colors">
                  lock
                </span>
              </div>
              <input
                className="w-full h-[56px] pl-12 pr-4 bg-white dark:bg-[#3d1f28] border-2 border-[#e6dbdf] dark:border-[#4d2934] rounded-full text-[#181113] dark:text-white placeholder:text-[#8a606e]/50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-base"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="pt-4">
            <button
              className="w-full h-[56px] bg-login-gradient text-white font-bold text-lg rounded-full shadow-xl shadow-accent-pink/20 hover:shadow-accent-pink/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
              <span className="material-symbols-outlined text-xl">bolt</span>
            </button>
          </div>
        </form>

        <p className="text-center text-[#8a606e] dark:text-[#c4a1ac] text-xs">
          Default: admin@pingflirt.com / admin123
        </p>
      </div>
    </div>
  );
}
