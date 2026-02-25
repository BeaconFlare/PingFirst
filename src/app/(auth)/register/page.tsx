"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/Toast";

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          username: username.trim(),
          password,
          email: email.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data.error || "Registration failed";
        setError(msg);
        toast.error(msg);
        return;
      }
      toast.success("Account created! Welcome ✨");
      router.push("/");
      router.refresh();
    } catch {
      const msg = "Registration failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#181113] min-h-screen flex flex-col">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e6dbdf] dark:border-slate-700 bg-white dark:bg-[#1a0c11] px-6 md:px-10 py-3">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo/pingflirt-logo.png"
                alt="PingFlirt"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
                priority
              />
            </Link>
            <Link
              href="/login"
              className="flex min-w-[84px] cursor-pointer items-center justify-center rounded-full h-10 px-5 border border-primary text-primary text-sm font-bold hover:bg-primary/5 transition-colors"
            >
              Login
            </Link>
          </header>

          <main className="flex-1 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-[480px] bg-white dark:bg-slate-800 rounded-xl shadow-xl shadow-primary/5 p-8 md:p-10 border border-[#f5f0f1] dark:border-slate-700">
              <div className="mb-8 text-center">
                <h1 className="text-[#181113] dark:text-white text-3xl font-black leading-tight tracking-tight mb-2">
                  Create Your Profile
                </h1>
                <p className="text-[#8a606e] dark:text-slate-400 text-base">
                  Join the community and start connecting
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {error && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm">
                    <span className="material-symbols-outlined">error</span>
                    {error}
                  </div>
                )}
                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] dark:text-white text-sm font-semibold ml-1">
                    Name
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] dark:text-slate-400 group-focus-within:text-brand-pink transition-colors">
                      person
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#181113] dark:text-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="Enter your full name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] dark:text-white text-sm font-semibold ml-1">
                    Unique Username
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] dark:text-slate-400 group-focus-within:text-brand-pink transition-colors">
                      alternate_email
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#181113] dark:text-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      autoComplete="username"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] dark:text-white text-sm font-semibold ml-1 flex justify-between">
                    Email
                    <span className="text-[#8a606e] dark:text-slate-400 font-normal text-xs uppercase tracking-wider">
                      Optional
                    </span>
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] dark:text-slate-400 group-focus-within:text-brand-pink transition-colors">
                      mail
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#181113] dark:text-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="your@email.com"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      autoComplete="email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 pb-2">
                  <label className="text-[#181113] dark:text-white text-sm font-semibold ml-1">
                    Password
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] dark:text-slate-400 group-focus-within:text-brand-pink transition-colors">
                      lock
                    </span>
                    <input
                      className="w-full pl-12 pr-12 h-14 rounded-xl border border-[#e6dbdf] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#181113] dark:text-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="Create a strong password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      minLength={6}
                      autoComplete="new-password"
                    />
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a606e] dark:text-slate-400 hover:text-brand-pink"
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      <span className="material-symbols-outlined">
                        {showPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-xl p-3 flex items-center justify-center gap-2 border border-primary/10">
                  <span className="text-brand-pink font-bold text-sm">
                    100 free sparks daily ✨
                  </span>
                </div>

                <button
                  className="w-full btn-gradient text-white h-14 rounded-full font-bold text-lg shadow-lg shadow-brand-pink/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Creating account..." : "Create Account"}
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-[#8a606e] dark:text-slate-400 text-sm">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="text-brand-pink font-bold hover:underline underline-offset-4 decoration-2"
                  >
                    Log in here
                  </Link>
                </p>
              </div>
            </div>
          </main>

          <footer className="py-6 px-10 flex flex-col items-center justify-center gap-4">
            <div className="flex gap-6 text-[#8a606e] dark:text-slate-400 text-xs font-medium uppercase tracking-widest">
              <Link href="#" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="#" className="hover:text-primary transition-colors">
                Safety
              </Link>
            </div>
            <p className="text-[#8a606e]/60 dark:text-slate-500 text-xs">© 2024 PingFlirt Inc.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
