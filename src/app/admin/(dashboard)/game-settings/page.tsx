"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useToast } from "@/components/Toast";

type Bot = {
  id: string;
  name: string;
  image: string | null;
  isActive: boolean;
  inGameProfile: boolean;
};

export default function GameSettingsPage() {
  const toast = useToast();
  const [bots, setBots] = useState<Bot[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/game-settings")
      .then((r) => r.json())
      .then((data) => setBots(data.bots || []))
      .catch(() => toast.error("Failed to load bots"))
      .finally(() => setLoading(false));
  }, []);

  const toggleInGame = async (botId: string, current: boolean) => {
    setUpdating(botId);
    try {
      const res = await fetch("/api/admin/game-settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ botId, inGameProfile: !current }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update");
      setBots((prev) =>
        prev.map((b) =>
          b.id === botId ? { ...b, inGameProfile: !current } : b
        )
      );
      toast.success("Updated");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed to update");
    } finally {
      setUpdating(null);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <p className="text-slate-500 dark:text-slate-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Game Settings
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Choose which profiles appear in the matching game. Users can swipe up to
          5 profiles per day.
        </p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50">
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Profile
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Include in matching game
                </th>
              </tr>
            </thead>
            <tbody>
              {bots.map((bot) => (
                <tr
                  key={bot.id}
                  className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50/50 dark:hover:bg-slate-700/30"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-600 shrink-0">
                        {bot.image ? (
                          <Image
                            src={bot.image}
                            alt={bot.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                            unoptimized
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400">
                            <span className="material-symbols-outlined">
                              person
                            </span>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {bot.name}
                        </p>
                        {!bot.isActive && (
                          <p className="text-xs text-amber-600 dark:text-amber-400">
                            Inactive
                          </p>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        bot.isActive
                          ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {bot.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => toggleInGame(bot.id, bot.inGameProfile)}
                      disabled={updating === bot.id}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-2 disabled:opacity-50 ${
                        bot.inGameProfile
                          ? "bg-primary"
                          : "bg-slate-200 dark:bg-slate-600"
                      }`}
                      role="switch"
                      aria-checked={bot.inGameProfile}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition ${
                          bot.inGameProfile ? "translate-x-5" : "translate-x-1"
                        }`}
                      />
                    </button>
                    {updating === bot.id && (
                      <span className="ml-2 text-xs text-slate-500">...</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {bots.length === 0 && (
          <div className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
            No bots yet. Create bots first.
          </div>
        )}
      </div>
    </div>
  );
}
