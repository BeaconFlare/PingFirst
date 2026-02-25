"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

type Match = {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string;
  matchedAt: string;
};

export default function MatchesPage() {
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          return fetch("/api/game/matches");
        }
        return null;
      })
      .then((res) => {
        if (res?.ok) return res.json();
        return { matches: [] };
      })
      .then((data) => setMatches(data.matches || []))
      .catch(() => setMatches([]))
      .finally(() => setLoading(false));
  }, []);

  if (!user) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <span className="material-symbols-outlined text-4xl text-slate-400 mb-4">
          people
        </span>
        <p className="text-slate-500 dark:text-slate-400 mb-4">
          Login to view your matches
        </p>
        <Link
          href="/login"
          className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
        >
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center p-8">
        <p className="text-slate-500 dark:text-slate-400">Loading matches...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
          My Matches
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          Your match will check your profile. If all goes well, we&apos;ll credit
          100 credits!
        </p>

        {matches.length === 0 ? (
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-12 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-400 mb-4 block">
              favorite
            </span>
            <p className="text-slate-600 dark:text-slate-300 mb-2">
              No matches yet
            </p>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
              Play the game and swipe right on profiles to add them here.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined">favorite</span>
              Play Game
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((match) => (
              <Link
                key={match.id}
                href={`/profile/${match.id}`}
                className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-200 dark:bg-slate-700">
                  {match.image ? (
                    <Image
                      src={match.image}
                      alt={match.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      unoptimized
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                      <span className="material-symbols-outlined text-6xl">
                        person
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                    <h3 className="text-lg font-bold text-white">
                      {match.name}, {match.age}
                    </h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-slate-600 dark:text-slate-300 text-sm line-clamp-2">
                    {match.bio}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">
                    Matched{" "}
                    {new Date(match.matchedAt).toLocaleDateString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
