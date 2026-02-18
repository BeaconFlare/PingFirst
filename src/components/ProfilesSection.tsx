"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export type Profile = {
  name: string;
  slug: string;
  bio: string;
  image: string;
  online: boolean;
  pulse: boolean;
};

export default function ProfilesSection({ profiles }: { profiles: Profile[] }) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <>
      <div className="flex items-center justify-between mb-8 pb-1">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Nearby Profiles
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            Discover new people matching your vibe
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all ${
              viewMode === "grid"
                ? "bg-primary text-white border-primary shadow-md"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:shadow-md"
            }`}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
          >
            <span className="material-symbols-outlined text-[22px] leading-none">
              grid_view
            </span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full border transition-all ${
              viewMode === "list"
                ? "bg-primary text-white border-primary shadow-md"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:shadow-md"
            }`}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
          >
            <span className="material-symbols-outlined text-[22px] leading-none">
              list
            </span>
          </button>
        </div>
      </div>

      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {profiles.map((profile) => (
            <div
              key={profile.name}
              className="group bg-white dark:bg-slate-800 rounded-[20px] overflow-hidden shadow-soft hover:shadow-xl transition-all duration-300 border border-slate-100/50 dark:border-slate-700/50"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Link
                  href={`/profile/${profile.slug}`}
                  className="absolute inset-0 z-0"
                >
                  {profile.online && (
                    <div className="absolute top-4 left-4 z-10 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1.5 border border-white/20">
                      <div
                        className={`w-2.5 h-2.5 bg-green-500 rounded-full ${profile.pulse ? "animate-pulse" : ""}`}
                      />
                      <span className="text-xs font-bold text-white uppercase tracking-wider">
                        Online
                      </span>
                    </div>
                  )}
                  <Image
                    src={profile.image}
                    alt={profile.name}
                    width={400}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  href="/login"
                  className="absolute bottom-4 right-4 z-10 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all hover:scale-105"
                  aria-label="Chat with this profile (login required)"
                >
                  <span className="material-symbols-outlined">chat</span>
                </Link>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between mb-1 gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate min-w-0">
                    {profile.name}
                  </h3>
                  <div className="flex items-center gap-1 shrink-0 h-9">
                    <Link
                      href="/login"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-300 hover:text-primary hover:bg-primary/5 transition-colors shrink-0"
                      aria-label="Wynk (login required)"
                      title="Wynk"
                    >
                      <span className="material-symbols-outlined text-[22px] leading-none select-none">
                        sentiment_satisfied_alt
                      </span>
                    </Link>
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-300 hover:text-primary hover:bg-primary/5 transition-colors cursor-pointer shrink-0">
                      <span className="material-symbols-outlined text-[22px] leading-none select-none">
                        favorite
                      </span>
                    </span>
                  </div>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2">
                  {profile.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {profiles.map((profile) => (
            <div
              key={profile.name}
              className="group flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-100/50 dark:border-slate-700/50 shadow-soft hover:shadow-md hover:border-primary/20 transition-all duration-200"
            >
              <Link
                href={`/profile/${profile.slug}`}
                className="relative shrink-0 w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-700"
              >
                <Image
                  src={profile.image}
                  alt={profile.name}
                  width={80}
                  height={80}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
                {profile.online && (
                  <div className="absolute bottom-1 right-1 w-3 h-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-800" />
                )}
              </Link>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/profile/${profile.slug}`}
                  className="block min-w-0"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">
                    {profile.name}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm line-clamp-2 mt-0.5">
                    {profile.bio}
                  </p>
                </Link>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="Wynk (login required)"
                  title="Wynk"
                >
                  <span className="material-symbols-outlined text-[24px]">
                    sentiment_satisfied_alt
                  </span>
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label="Chat (login required)"
                  title="Chat"
                >
                  <span className="material-symbols-outlined text-[24px]">
                    chat
                  </span>
                </Link>
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors cursor-pointer">
                  <span className="material-symbols-outlined text-[24px]">
                    favorite
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-12 text-center pb-12">
        <button
          type="button"
          className="px-8 py-3 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
        >
          Load more profiles
        </button>
      </div>
    </>
  );
}
