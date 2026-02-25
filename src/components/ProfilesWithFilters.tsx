"use client";

import { useState, useMemo, useEffect } from "react";
import ProfilesSection from "./ProfilesSection";

export type Profile = {
  id: string;
  name: string;
  slug: string;
  bio: string;
  image: string;
  online: boolean;
  pulse: boolean;
  age?: number;
};

const AGE_RANGES = [
  { label: "All ages", min: 0, max: 999 },
  { label: "18-25", min: 18, max: 25 },
  { label: "18-30", min: 18, max: 30 },
  { label: "26-35", min: 26, max: 35 },
  { label: "36+", min: 36, max: 999 },
] as const;

export default function ProfilesWithFilters({ profiles }: { profiles: Profile[] }) {
  const [search, setSearch] = useState("");
  const [ageRangeIndex, setAgeRangeIndex] = useState(1);
  const [onlineOnly, setOnlineOnly] = useState(false);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [showAgeDropdown, setShowAgeDropdown] = useState(false);
  const [showOnlineDropdown, setShowOnlineDropdown] = useState(false);
  const [showFavoritesDropdown, setShowFavoritesDropdown] = useState(false);
  const [favoritedIds, setFavoritedIds] = useState<Set<string>>(new Set());
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [wynkedIds, setWynkedIds] = useState<Set<string>>(new Set());
  const [chatBotIds, setChatBotIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/favorites").then((r) => r.json()),
      fetch("/api/user/chats").then((r) => r.json()),
    ]).then(([meRes, favRes, chatsRes]) => {
      setIsLoggedIn(!!meRes?.user);
      setFavoritedIds(new Set((favRes?.favorites ?? []) as string[]));
      const botIds = new Set<string>((chatsRes?.botIds ?? []) as string[]);
      setWynkedIds(botIds);
      setChatBotIds(botIds);
    });
  }, []);

  const filteredProfiles = useMemo(() => {
    let result = profiles;

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.bio.toLowerCase().includes(q)
      );
    }

    const ageRange = AGE_RANGES[ageRangeIndex];
    if (ageRange && ageRange.min > 0) {
      result = result.filter((p) => {
        const age = p.age ?? parseInt(p.name.match(/\d+/)?.[0] || "0", 10);
        return age >= ageRange.min && age <= ageRange.max;
      });
    }

    if (onlineOnly) {
      result = result.filter((p) => p.online);
    }

    if (favoritesOnly && favoritedIds.size > 0) {
      result = result.filter((p) => favoritedIds.has(p.id));
    }

    return result;
  }, [profiles, search, ageRangeIndex, onlineOnly, favoritesOnly, favoritedIds]);

  const handleFavoriteChange = (botId: string, added: boolean) => {
    setFavoritedIds((prev) => {
      const next = new Set(prev);
      if (added) next.add(botId);
      else next.delete(botId);
      return next;
    });
  };

  const handleWynkedChange = (botId: string) => {
    setWynkedIds((prev) => new Set(prev).add(botId));
    setChatBotIds((prev) => new Set(prev).add(botId));
  };

  return (
    <>
      <header className="bg-white dark:bg-[#1a0c11] border-b border-slate-200 dark:border-slate-800 p-6 z-10">
        <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <div className="relative group">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
                search
              </span>
              <input
                className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/20 text-slate-900 dark:text-white placeholder:text-slate-400"
                placeholder="Search profiles, interests, or locations..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowAgeDropdown(!showAgeDropdown);
                  setShowOnlineDropdown(false);
                  setShowFavoritesDropdown(false);
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  ageRangeIndex > 0
                    ? "bg-primary/10 text-primary dark:bg-primary/20"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <span className="material-symbols-outlined text-xl">tune</span>
                Age: {AGE_RANGES[ageRangeIndex].label}
                <span className="material-symbols-outlined text-lg">
                  expand_more
                </span>
              </button>
              {showAgeDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowAgeDropdown(false)}
                    aria-hidden
                  />
                  <div className="absolute right-0 top-full mt-1 z-20 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 min-w-[140px]">
                    {AGE_RANGES.map((range, i) => (
                      <button
                        key={range.label}
                        type="button"
                        onClick={() => {
                          setAgeRangeIndex(i);
                          setShowAgeDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm ${
                          ageRangeIndex === i
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowOnlineDropdown(!showOnlineDropdown);
                  setShowAgeDropdown(false);
                  setShowFavoritesDropdown(false);
                }}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  onlineOnly
                    ? "bg-primary/10 text-primary dark:bg-primary/20"
                    : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                }`}
              >
                <span className="material-symbols-outlined text-xl">
                  fiber_manual_record
                </span>
                Online Now
                <span className="material-symbols-outlined text-lg">
                  expand_more
                </span>
              </button>
              {showOnlineDropdown && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowOnlineDropdown(false)}
                    aria-hidden
                  />
                  <div className="absolute right-0 top-full mt-1 z-20 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 min-w-[140px]">
                    <button
                      type="button"
                      onClick={() => {
                        setOnlineOnly(false);
                        setShowOnlineDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm ${
                        !onlineOnly
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                      }`}
                    >
                      All
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOnlineOnly(true);
                        setShowOnlineDropdown(false);
                      }}
                      className={`w-full px-4 py-2 text-left text-sm ${
                        onlineOnly
                          ? "bg-primary/10 text-primary font-medium"
                          : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                      }`}
                    >
                      Online only
                    </button>
                  </div>
                </>
              )}
            </div>

            {isLoggedIn && (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowFavoritesDropdown(!showFavoritesDropdown);
                    setShowAgeDropdown(false);
                    setShowOnlineDropdown(false);
                  }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                    favoritesOnly
                      ? "bg-primary/10 text-primary dark:bg-primary/20"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  }`}
                >
                  <span className="material-symbols-outlined text-xl">
                    favorite
                  </span>
                  My favorites
                  <span className="material-symbols-outlined text-lg">
                    expand_more
                  </span>
                </button>
                {showFavoritesDropdown && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setShowFavoritesDropdown(false)}
                      aria-hidden
                    />
                    <div className="absolute right-0 top-full mt-1 z-20 py-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 min-w-[140px]">
                      <button
                        type="button"
                        onClick={() => {
                          setFavoritesOnly(false);
                          setShowFavoritesDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm ${
                          !favoritesOnly
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                        }`}
                      >
                        All
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFavoritesOnly(true);
                          setShowFavoritesDropdown(false);
                        }}
                        className={`w-full px-4 py-2 text-left text-sm ${
                          favoritesOnly
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                        }`}
                      >
                        My favorites
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 md:p-8">
        <div className="w-full">
          <ProfilesSection
            profiles={filteredProfiles}
            favoritedIds={favoritedIds}
            wynkedIds={wynkedIds}
            chatBotIds={chatBotIds}
            isLoggedIn={isLoggedIn}
            onFavoriteChange={handleFavoriteChange}
            onWynkedChange={handleWynkedChange}
          />
        </div>
      </div>
    </>
  );
}
