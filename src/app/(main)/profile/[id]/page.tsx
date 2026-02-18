import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PingFlirt - Profile",
};

const SARAH_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCTAOQzAryDA0YngytluOOPRl1r8iAk2ibpFWa3VCzvxSGNbRa2K9UpLPbYXRVYpVJJdy4VNo1oY4Jx2hyJ93XpkR_47RgXyaoWLj2-HzznttO8J94ZXIhzzvjyDvafvvtjf_DLWhH81Iic0IOOEWz8_4ZHQCAtsjbSjzrug3PKls1xm_-biYdHNIqapnb0oxSYtDUxnVqLRakY0lfJc8yYSMFtsHp84eYBsDNCqvg1EnzaRBZbpnS0euWVLYjLwxlM5Hh0iXyzkoU";
const USER_AVATAR =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDAgdKstiXnauHojWIRNS57L316l8fQC4EGinF2MNZDA6Z_Tfot0WL7pIGHQFwzctqyAndKoB6-2PUX1S5dfVrBB2TVUsDbr-MozCStzUPK-J38dbu6wgrDpZ_poCtRa4H-amr_liK-96v-bh5-jOe2nva55WJw0wVAfORW50WJYSlTT5rKs3VGCmEMP7qAZrM0kNMdFKJ2tyMVsWTutzKBBb2lsjY4vKWvrj0RYW2wkxRtmOghSZ4igIPL1u9Tj7Qj-RJuqObkrXA";

export default function ProfileDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#181113] dark:text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#1a0c11] border-r border-primary/10 flex flex-col h-full shrink-0">
        <div className="p-6">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo/pingflirt-logo.png"
              alt="PingFlirt"
              width={140}
              height={40}
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>
        <nav className="flex-1 px-4 mt-4 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined">house</span>
            <span className="font-medium text-sm">Home</span>
          </Link>
          <Link
            href="/conversations"
            className="flex items-center gap-3 px-4 py-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined">chat</span>
            <span className="font-medium text-sm">Messages</span>
          </Link>
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-full bg-primary/10 text-primary transition-colors"
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              explore
            </span>
            <span className="font-medium text-sm">Discover</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined">favorite</span>
            <span className="font-medium text-sm">Matches</span>
          </Link>
        </nav>
        <div className="px-4 py-6 space-y-2 border-t border-primary/10">
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-3 rounded-full text-gray-500 dark:text-gray-400 hover:bg-primary/5 transition-colors"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-medium text-sm">Settings</span>
          </Link>
          <div className="p-4 bg-primary/5 rounded-2xl mt-4">
            <div className="flex items-center gap-3">
              <div
                className="size-10 rounded-full bg-cover bg-center border-2 border-primary shrink-0"
                style={{ backgroundImage: `url('${USER_AVATAR}')` }}
                role="img"
                aria-label="Your avatar"
              />
              <div className="overflow-hidden min-w-0">
                <p className="text-sm font-bold truncate">Alex James</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Premium Member
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-start">
          {/* Left: Profile Image */}
          <div className="w-full md:w-5/12 sticky top-0">
            <div className="relative group">
              <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shadow-primary/20 bg-gray-200 dark:bg-slate-800">
                <Image
                  src={SARAH_IMAGE}
                  alt="Sarah Profile"
                  width={600}
                  height={800}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center glass-card p-4 rounded-full">
                <div className="flex gap-2">
                  <span className="size-2 rounded-full bg-white/50" />
                  <span className="size-2 rounded-full bg-white" />
                  <span className="size-2 rounded-full bg-white/50" />
                </div>
                <button
                  type="button"
                  className="size-10 rounded-full bg-white text-primary flex items-center justify-center hover:scale-110 transition-transform shadow-lg"
                >
                  <span className="material-symbols-outlined">fullscreen</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Profile Details */}
          <div className="w-full md:w-7/12 py-4">
            <div className="flex flex-col gap-8">
              <div className="space-y-4">
                <div className="flex items-end gap-4">
                  <h2 className="text-5xl font-black text-[#181113] dark:text-white tracking-tight">
                    Sarah, 26
                  </h2>
                  <div className="flex items-center gap-2 mb-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    Active Now
                  </div>
                </div>
                <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-lg">
                      location_on
                    </span>
                    <span className="text-sm font-medium">
                      Brooklyn, New York
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-lg">
                      work
                    </span>
                    <span className="text-sm font-medium">
                      Creative Director
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#181113] dark:text-white">
                  About Me
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg max-w-xl">
                  Just a coffee enthusiast looking for someone to explore the
                  city&apos;s hidden gems with. Usually found in a bookstore or
                  hiking up a trail on weekends. Photography is my passion, but
                  good conversation is what keeps me around. ☕️📸
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#181113] dark:text-white">
                  Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Photography",
                    "Travel",
                    "Coffee Lover",
                    "Hiking",
                    "Vinyl Records",
                    "Sushi",
                  ].map((interest) => (
                    <span
                      key={interest}
                      className="px-5 py-2 rounded-full bg-white dark:bg-slate-800 border border-primary/10 text-gray-700 dark:text-gray-300 text-sm font-medium hover:border-primary/30 transition-colors cursor-default"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/login"
                    className="gradient-btn px-8 py-4 rounded-full text-white font-bold flex items-center gap-3 shadow-xl shadow-primary/20 hover:scale-105 transition-transform"
                  >
                    <span className="material-symbols-outlined">send</span>
                    Send Message
                  </Link>
                  <Link
                    href="/login"
                    className="outline-gradient-btn size-[56px] flex items-center justify-center rounded-full text-primary hover:scale-105 transition-transform shrink-0"
                    aria-label="Wynk"
                    title="Wynk"
                  >
                    <span className="material-symbols-outlined text-[28px]">
                      sentiment_satisfied_alt
                    </span>
                  </Link>
                  <button
                    type="button"
                    className="size-[56px] flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-primary/10 text-gray-400 hover:text-primary transition-colors shrink-0"
                    aria-label="Add to favourites"
                    title="Favourite"
                  >
                    <span className="material-symbols-outlined text-[28px]">
                      favorite
                    </span>
                  </button>
                </div>
                <p className="text-gray-400 text-xs italic flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">
                    schedule
                  </span>
                  Replies may take some time if offline.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6 border-t border-primary/5">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Height
                  </p>
                  <p className="font-medium">168 cm</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Education
                  </p>
                  <p className="font-medium">NYU Tisch School</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Zodiac
                  </p>
                  <p className="font-medium">Gemini</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Smoking
                  </p>
                  <p className="font-medium">Never</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
