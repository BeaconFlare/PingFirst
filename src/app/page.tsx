import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import ProfilesSection from "@/components/ProfilesSection";

export const metadata: Metadata = {
  title: "PingFlirt – Discover profiles",
};

const PROFILES = [
  {
    name: "Sarah, 24",
    slug: "sarah",
    bio: "Travel enthusiast and coffee lover. Always looking for the next hidden cafe in the city.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkgYtBRbtDngLZ-SH-odIbisGFdJufuHEhORXcsArj0Zi65eJoyblfd9xUYEHJ1nd017bAyGJ5NuCqYooGEizgRzz5qK2Emj-_kR9Ty0mDYWzno5EVM1KGCIsDNw9UgdID0Ik2Lkuxak9azU26mRsvchlzFIaO2ibczAf7ZD3Apf5QNtBjLgFGU6MD1yfjMU4DHIsEYiyGX_8UVX6rry8o0rqGBh-4gNXOGxt9WWgMZ3-P28hGF30WO-NDrNvJEVq-UCa6w3DTgrw",
    online: true,
    pulse: true,
  },
  {
    name: "Mike, 28",
    slug: "mike",
    bio: "Always looking for the next adventure. Weekend hiker and amateur photographer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeNYaDWmMfiCGrUJ6FiTbtWEjXyU2AzZyVnNJy8VLK6qc80TG4xkNfj1o48qGSqHfaoWsYkZDwZ7faYt1fXuotatljgRLcwiip33-4-nooW8eEUMENsT1VFoEgljfkH3NZk5OInm1_b_9dyjgqSv8p_5cRo9_Ot-4SYI83F9g-yasx1j7PUQRaorCI5ys74f9ZU_QCrFj_CeXN92kQAns-jsbn6wemCe8eS3ewn2dBXLzL3AHiI750z8iHnl7Qqb6_OYqzoLwC5y4",
    online: true,
    pulse: false,
  },
  {
    name: "Elena, 22",
    slug: "elena",
    bio: "Artist, dreamer, and cat person. Let's talk about art or movies!",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFfu7k-r8mXhfl2TsO74txwzxllue1ylkLEWmUlyWj_0S9--7MqWKcMKvq85YSS7-uH1d9JaLJiYagyGFt3Rc5IpOjC80WZJO-qcVfSsUuDFECPJ53NzXuxS_14dO8k4CSR0SAM9gySneQrphGe7fFQIAdBsJMusZwe6qEIlrgTUGVqi0P9s3B1-rKWP1EwACUkBEs2nostiBLWSJjezv2QJlr2i-tDwGN-hiEGU31ZLrMEvLO3vInc96KrcQNeda6nZAmKce3UdE",
    online: false,
    pulse: false,
  },
  {
    name: "David, 30",
    slug: "david",
    bio: "Fitness freak and amateur chef. Can make a mean pasta carbonara.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIdJaVeM8uTdCXw8R905F0d9oPEBhm6uKLwdPKQWp4NgNTiOGiNC8cL7ACCDMIlbi9dxMTrpquauVDvR1gOxQm74gBIdmaN-kCUeZwhTyjSWFQvP5SJeYXHZ5LsztKskyx0enJG1qVBp_czVwcL9xY2s4QVDDXUx1xDsKn1LvXr-MkVRb_5PhxoXrUl7WqPukHHMrR9rmtxtMFCxmT5I3xC_G77xzUnoNG_3XpbHt7SngQwj_9cALAi-AD2jxayA6SM0KXxd6O4Xw",
    online: true,
    pulse: false,
  },
  {
    name: "Jessica, 26",
    slug: "jessica",
    bio: "Yoga instructor, vegan, and sustainability advocate. Let's go to the farmer's market.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsewJAf3fSYgsoBKJ8NCOhz7ksTd5XRw_MqPH421vbFXbn9hW-qO5cYSQzUvcSIklKMDntGGJgq9cqRjjm_IyALvUy9QdG7HassJokSP0NV0JtI2ZUXHME6_w04ItjeLbwkFjE0baLeWnf88C6D4I66DMjP8URnPPZhJ-5p_9FXbf7hMCxRJ6Bh0ethdBlX9F4bkarZ6i2kRT06cSHQX7KyE2Nna2sFSM1ZTvUU6vAlrtp_1K843tVDCN1xPTV2pGxD7UWuvAnuZ4",
    online: false,
    pulse: false,
  },
  {
    name: "Alex, 29",
    slug: "alex",
    bio: "Tech entrepreneur. I love chess, jazz, and deep conversations over wine.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg5eReBYzbQSVg3nKTE1Q9OGeejGcjyIFevEJD-EH65LjE-7DBc_tdyTkgN9BJo0mn2kq4u27QfsQ008eaG5UBULhEELSs0sR-_vGd8zuerBQfyuKlg3rK4mMX5FKequwMZ0sN8A_5IaB5rDlxpmiHOVQKuoogLOTsQiYcgdd5Mn7vdgimJVFzq5DjhmYaHRWcuxhn0sOXOVp6jHXUYdIdAr0YJN-DpnIH8asr9Yc4e5Ze1OAoRxE2A2PekaXVG-MbDyYKzgfSB5k",
    online: true,
    pulse: false,
  },
  {
    name: "Chloe, 25",
    slug: "chloe",
    bio: "Bookworm and amateur florist. Looking for someone to explore bookstores with.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhZRYHZi_uEdnN3gpbx1ivtKAeA5_Sy7558ehWMO93CnD6mxnSq_jgnwEeT0p75YRwxlcxdFR8ASNpJn6ALA3TmfVmh9YJxx3Qq6Cbv-7kOiaDJT5kXmxT9DDQMtfVqPIS4GeffMpf8tz8--of_PnXf9f8gZ8Z2kyewGbKsXiIi4mRt5Hv4BYRLED36UD7nQtIF8LIqhZv4F4Fq-feqAAImnhV4QgzuHAwU7wLU9KdTMu74v3UVAHyS-mi-RAKd5woCItu5ed6Ttc",
    online: false,
    pulse: false,
  },
  {
    name: "Ryan, 31",
    slug: "ryan",
    bio: "Guitarist in a local band. I love surfing, vinyl records, and craft beer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuhZBkxwRtxSwBt9yVeDCvyEsYKJNYJ2RUPMcWA7PYU5yHfgga5GZyhQBnHeGpMCKRx0scq2tg26SVR6lDdG_GLT7LGBwZ7dCQEW4_M0RvD3n_PPzY0j9Ru6Y8gnwN8ZmAF_aJY1-OhqCGk6o74zkmjN2WpEFWK3kI59O1AHKJdhQITWb1iKYdpCmcbjKmPn_5wD7c95xSdNTVqeN9nv51d_mvwlbf5No1zpuRyaGRrYwtZWvJVrK6HeAz-4MP_cS9QUvF7ZvZIe8",
    online: true,
    pulse: true,
  },
];

export default function HomePage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-slate-900 antialiased">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-[#1a0c11] border-r border-slate-200 dark:border-slate-800 flex flex-col z-20">
        <div className="p-8">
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
          <div className="bg-primary/10 dark:bg-primary/20 border border-primary/20 p-4 rounded-xl flex items-center justify-between group cursor-pointer hover:bg-primary/20 transition-colors">
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Your Balance
              </span>
              <p className="text-slate-900 dark:text-white font-bold text-lg">
                ✨ 84 Sparks
              </p>
            </div>
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">
              add_circle
            </span>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl active-nav transition-all"
          >
            <span className="material-symbols-outlined">person_search</span>
            <span className="font-medium">Profiles</span>
          </Link>
          <Link
            href="/conversations"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
          >
            <span className="material-symbols-outlined">forum</span>
            <span className="font-medium">Conversations</span>
          </Link>
          <Link
            href="#"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
          >
            <span className="material-symbols-outlined">settings</span>
            <span className="font-medium">Settings</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-100 dark:border-slate-800">
          <Link
            href="/login"
            className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-red-500 transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-medium">Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="bg-white dark:bg-[#1a0c11] border-b border-slate-200 dark:border-slate-800 p-6 z-10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1 max-w-xl">
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                  search
                </span>
                <input
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-slate-900 dark:text-white placeholder:text-slate-400"
                  placeholder="Search profiles, interests, or locations..."
                  type="text"
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">tune</span>
                Age: 18-30
                <span className="material-symbols-outlined text-lg">
                  expand_more
                </span>
              </button>
              <button
                type="button"
                className="flex items-center gap-2 px-4 py-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <span className="material-symbols-outlined text-xl">
                  fiber_manual_record
                </span>
                Online Now
                <span className="material-symbols-outlined text-lg">
                  expand_more
                </span>
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <ProfilesSection profiles={PROFILES} />
          </div>
        </div>
      </main>
    </div>
  );
}
