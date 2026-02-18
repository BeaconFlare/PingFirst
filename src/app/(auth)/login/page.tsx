import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login | PingFlirt",
};

export default function LoginPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#181113] antialiased overflow-x-hidden min-h-screen">
      <div className="soft-blob -top-20 -right-20" />
      <div className="soft-blob -bottom-20 -left-20" />
      <div className="relative flex min-h-screen w-full flex-col items-center justify-center p-4">
        <div className="w-full max-w-[440px] flex flex-col items-center gap-8 py-12 px-6 sm:px-10 bg-white/60 dark:bg-[#2d161d]/60 rounded-xl shadow-2xl shadow-primary/5 border border-white/40 glass-effect">
          {/* Logo Section */}
          <div className="flex flex-col items-center gap-3 text-center">
            <Image
              src="/logo/pingflirt-logo.png"
              alt="PingFlirt"
              width={200}
              height={56}
              className="h-14 w-auto object-contain"
              priority
            />
            <p className="text-[#8a606e] dark:text-[#c4a1ac] text-sm font-medium tracking-wide italic">
              Send a ping. Start a spark.
            </p>
          </div>

          {/* Login Form */}
          <form action="#" className="w-full flex flex-col gap-5" method="POST">
            <div className="flex flex-col gap-2">
              <label className="text-[#181113] dark:text-white text-sm font-semibold ml-4">
                Username
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-[#8a606e] text-xl group-focus-within:text-primary transition-colors">
                    person
                  </span>
                </div>
                <input
                  className="w-full h-[56px] pl-12 pr-4 bg-white dark:bg-[#3d1f28] border-2 border-[#e6dbdf] dark:border-[#4d2934] rounded-full text-[#181113] dark:text-white placeholder:text-[#8a606e]/50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-base"
                  placeholder="your_username"
                  type="text"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center ml-4 mr-2">
                <label className="text-[#181113] dark:text-white text-sm font-semibold">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs font-bold text-primary hover:text-accent-purple transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-[#8a606e] text-xl group-focus-within:text-primary transition-colors">
                    lock
                  </span>
                </div>
                <input
                  className="w-full h-[56px] pl-12 pr-12 bg-white dark:bg-[#3d1f28] border-2 border-[#e6dbdf] dark:border-[#4d2934] rounded-full text-[#181113] dark:text-white placeholder:text-[#8a606e]/50 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none text-base"
                  placeholder="••••••••"
                  type="password"
                />
                <button
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8a606e] hover:text-primary transition-colors"
                  type="button"
                >
                  <span className="material-symbols-outlined text-xl">
                    visibility
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-4">
              <button
                className="w-full h-[56px] bg-login-gradient text-white font-bold text-lg rounded-full shadow-xl shadow-accent-pink/20 hover:shadow-accent-pink/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                type="submit"
              >
                <span>Login</span>
                <span className="material-symbols-outlined text-xl">bolt</span>
              </button>
            </div>
          </form>

          {/* Footer Section */}
          <div className="w-full flex flex-col items-center gap-6">
            <div className="w-full flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-[#e6dbdf] dark:bg-[#4d2934]" />
              <span className="text-[#8a606e] text-xs font-bold uppercase tracking-widest">
                or
              </span>
              <div className="h-[1px] flex-1 bg-[#e6dbdf] dark:bg-[#4d2934]" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <p className="text-[#8a606e] dark:text-[#c4a1ac] text-sm">
                Don&apos;t have an account?
              </p>
              <Link
                href="/register"
                className="text-primary dark:text-accent-pink font-extrabold text-base hover:underline underline-offset-4 decoration-2 transition-all"
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-6 opacity-40">
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">
              verified_user
            </span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              Secure Ping
            </span>
          </div>
          <div className="flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">favorite</span>
            <span className="text-[10px] font-bold uppercase tracking-tighter">
              Spark Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
