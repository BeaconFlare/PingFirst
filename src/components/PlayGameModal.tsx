"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "./Toast";

type Profile = {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function PlayGameModal({ isOpen, onClose }: Props) {
  const toast = useToast();
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(false);
  const [limitReached, setLimitReached] = useState(false);
  const [allSwiped, setAllSwiped] = useState(false);
  const [swiping, setSwiping] = useState(false);

  const fetchProfiles = useCallback(async () => {
    if (!isLoggedIn) return;
    setLoading(true);
    try {
      const res = await fetch("/api/game/profiles");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to fetch");
      setProfiles(data.profiles || []);
      setLimitReached(data.limitReached || false);
      setAllSwiped(data.allSwiped || false);
      setIndex(0);
    } catch {
      toast.error("Failed to load profiles");
      onClose();
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, onClose, toast]);

  useEffect(() => {
    if (isOpen) {
      fetch("/api/auth/me")
        .then((r) => r.json())
        .then((d) => setIsLoggedIn(!!d?.user))
        .catch(() => setIsLoggedIn(false));
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && isLoggedIn) {
      fetchProfiles();
    }
  }, [isOpen, isLoggedIn, fetchProfiles]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSwipe = async (action: "accepted" | "rejected") => {
    const current = profiles[index];
    if (!current || swiping) return;

    setSwiping(true);
    try {
      const res = await fetch("/api/game/swipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ botId: current.id, action }),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to swipe");
        if (data.limitReached) {
          setLimitReached(true);
          setProfiles([]);
        }
        return;
      }

      if (action === "accepted") {
        toast.success(
          "Your match will check your profile. If all goes well, we'll credit 100 credits absolutely free!"
        );
      }

      if (data.limitReached || index >= profiles.length - 1) {
        setProfiles([]);
        setLimitReached(true);
      } else {
        setIndex((i) => i + 1);
      }
    } catch {
      toast.error("Failed to swipe");
    } finally {
      setSwiping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Play matching game"
    >
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 text-slate-700 dark:text-slate-300 transition-colors"
          aria-label="Close"
        >
          <span className="material-symbols-outlined">close</span>
        </button>

        {isLoggedIn === null ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            Loading...
          </div>
        ) : !isLoggedIn ? (
          <div className="p-8 text-center">
            <span className="material-symbols-outlined text-3xl text-slate-400 mb-4 block">
              favorite
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              Log in to play
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-6">
              Sign in to swipe profiles and win credits!
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
            >
              Log in
            </Link>
          </div>
        ) : loading ? (
          <div className="p-12 text-center text-slate-500 dark:text-slate-400">
            Loading profiles...
          </div>
        ) : limitReached || profiles.length === 0 ? (
          <div className="p-8 text-center">
            {limitReached || allSwiped ? (
              <>
                <span className="material-symbols-outlined text-4xl text-primary mb-4 block">
                  schedule
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  Come back tomorrow
                </h2>
                <p className="text-slate-500 dark:text-slate-400">
                  {limitReached
                    ? "You've used your 5 swipes for today. Come back tomorrow for more profiles and to win more credits!"
                    : "You've seen everyone! Come back tomorrow for new profiles."}
                </p>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-4xl text-slate-400 mb-4 block">
                  person_add
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                  No profiles yet
                </h2>
                <p className="text-slate-500 dark:text-slate-400">
                  No profiles available for the game. An admin needs to add profiles in Game Settings. Check back later!
                </p>
              </>
            )}
          </div>
        ) : (
          <>
            <div className="p-4 pb-2">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white text-center">
                Play Game
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                Swipe right to like, left to pass. Up to 5 per day.
              </p>
            </div>

            {/* Card stack */}
            <div className="relative min-h-[420px] mx-4 flex items-center justify-center">
              {/* Back cards (queue) */}
              {profiles.slice(index + 1, index + 4).map((p, i) => (
                <div
                  key={p.id}
                  className="absolute w-[85%] max-w-[320px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-lg"
                  style={{
                    transform: `scale(${0.9 - i * 0.05}) translateY(${(i + 1) * 8}px)`,
                    zIndex: 10 - i,
                  }}
                >
                  <div className="aspect-[4/5] relative bg-slate-200 dark:bg-slate-600">
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        <span className="material-symbols-outlined text-6xl">
                          person
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-slate-900 dark:text-white truncate">
                      {p.name}, {p.age}
                    </p>
                  </div>
                </div>
              ))}

              {/* Front card */}
              {profiles[index] && (
                <div
                  className="relative w-full max-w-[340px] rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 shadow-xl z-20"
                  style={{ minHeight: 380 }}
                >
                  <div className="aspect-[4/5] relative bg-slate-200 dark:bg-slate-600">
                    {profiles[index].image ? (
                      <Image
                        src={profiles[index].image}
                        alt={profiles[index].name}
                        fill
                        className="object-cover"
                        unoptimized
                        priority
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                        <span className="material-symbols-outlined text-8xl">
                          person
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {profiles[index].name}, {profiles[index].age}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-300 text-sm mt-1 line-clamp-3">
                      {profiles[index].bio}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="p-6 pt-4 flex justify-center gap-8">
              <button
                type="button"
                onClick={() => handleSwipe("rejected")}
                disabled={swiping}
                className="w-14 h-14 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors disabled:opacity-50"
                aria-label="Pass"
              >
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwipe("accepted")}
                disabled={swiping}
                className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center text-white shadow-lg shadow-primary/30 transition-colors disabled:opacity-50"
                aria-label="Like"
              >
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  favorite
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
