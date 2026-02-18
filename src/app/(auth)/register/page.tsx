import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register | PingFlirt",
};

export default function RegisterPage() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-[#181113] min-h-screen flex flex-col">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          {/* Top Navigation Bar */}
          <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-[#e6dbdf] bg-white px-6 md:px-10 py-3">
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

          {/* Main Content */}
          <main className="flex-1 flex items-center justify-center p-4 md:p-8">
            <div className="w-full max-w-[480px] bg-white rounded-xl shadow-xl shadow-primary/5 p-8 md:p-10 border border-[#f5f0f1]">
              <div className="mb-8 text-center">
                <h1 className="text-[#181113] text-3xl font-black leading-tight tracking-tight mb-2">
                  Create Your Profile
                </h1>
                <p className="text-[#8a606e] text-base">
                  Join the community and start connecting
                </p>
              </div>

              <form className="space-y-5" action="#">
                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] text-sm font-semibold ml-1">
                    Name
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] group-focus-within:text-brand-pink transition-colors">
                      person
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] bg-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="Enter your full name"
                      type="text"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] text-sm font-semibold ml-1">
                    Unique Username
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] group-focus-within:text-brand-pink transition-colors">
                      alternate_email
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] bg-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="username"
                      type="text"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#181113] text-sm font-semibold ml-1 flex justify-between">
                    Email
                    <span className="text-[#8a606e] font-normal text-xs uppercase tracking-wider">
                      Optional
                    </span>
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] group-focus-within:text-brand-pink transition-colors">
                      mail
                    </span>
                    <input
                      className="w-full pl-12 pr-4 h-14 rounded-xl border border-[#e6dbdf] bg-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="your@email.com"
                      type="email"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2 pb-2">
                  <label className="text-[#181113] text-sm font-semibold ml-1">
                    Password
                  </label>
                  <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#8a606e] group-focus-within:text-brand-pink transition-colors">
                      lock
                    </span>
                    <input
                      className="w-full pl-12 pr-12 h-14 rounded-xl border border-[#e6dbdf] bg-white focus:border-brand-pink focus:ring-4 focus:ring-brand-pink/10 transition-all placeholder:text-[#8a606e]/50 text-base"
                      placeholder="Create a strong password"
                      type="password"
                    />
                    <button
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a606e] hover:text-brand-pink"
                      type="button"
                    >
                      <span className="material-symbols-outlined">
                        visibility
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
                  className="w-full btn-gradient text-white h-14 rounded-full font-bold text-lg shadow-lg shadow-brand-pink/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  type="button"
                >
                  <span>Create Account</span>
                  <span className="material-symbols-outlined">arrow_forward</span>
                </button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-[#8a606e] text-sm">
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
            <div className="flex gap-6 text-[#8a606e] text-xs font-medium uppercase tracking-widest">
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
            <p className="text-[#8a606e]/60 text-xs">© 2024 PingFlirt Inc.</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
