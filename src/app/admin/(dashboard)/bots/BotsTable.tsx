"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { useToast } from "@/components/Toast";

type Bot = {
  id: string;
  name: string;
  age: number;
  bio: string;
  image: string | null;
  interests: string;
  isActive: boolean;
  createdAt: string;
};

export default function BotsTable() {
  const toast = useToast();
  const [bots, setBots] = useState<Bot[]>([]);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchBots = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      params.set("limit", "100");
      const res = await fetch(`/api/admin/bots?${params}`);
      const data = await res.json();
      if (res.ok) {
        setBots(data.bots || []);
      }
    } catch {
      setBots([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchBots();
  }, [fetchBots]);

  async function handleDelete(id: string) {
    if (!confirm("Are you sure you want to delete this bot?")) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/admin/bots/${id}`, { method: "DELETE" });
      if (res.ok) {
        setBots((prev) => prev.filter((b) => b.id !== id));
        toast.success("Bot deleted");
      } else {
        toast.error("Failed to delete");
      }
    } catch {
      toast.error("Failed to delete");
    } finally {
      setDeletingId(null);
    }
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearch(searchInput.trim());
  }

  if (loading && bots.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
        <p className="text-slate-500 dark:text-slate-400">Loading bots...</p>
      </div>
    );
  }

  if (bots.length === 0) {
    return (
      <div className="space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by name..."
            className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
          >
            Search
          </button>
        </form>
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            {search ? "No bots match your search." : "No bots yet."}
          </p>
          <Link
            href="/admin/bots/new"
            className="inline-flex items-center gap-2 mt-4 text-primary font-medium hover:underline"
          >
            <span className="material-symbols-outlined">add</span>
            Add your first bot
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search by name..."
          className="flex-1 max-w-md px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
        >
          Search
        </button>
        {search && (
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSearchInput("");
            }}
            className="px-4 py-2 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            Clear
          </button>
        )}
      </form>
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Profile
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Name
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Bio
                </th>
                <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-right py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {bots.map((bot) => (
                <tr
                  key={bot.id}
                  className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                >
                  <td className="py-4 px-6">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-600 shrink-0">
                      {bot.image ? (
                        <Image
                          src={bot.image}
                          alt={bot.name}
                          width={56}
                          height={56}
                          className="w-full h-full object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                          <span className="material-symbols-outlined">person</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="font-medium text-slate-900 dark:text-white">
                      {bot.name}
                    </span>
                  </td>
                  <td className="py-4 px-6 max-w-xs">
                    <p className="text-slate-500 dark:text-slate-400 text-sm truncate">
                      {bot.bio || "—"}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                        bot.isActive
                          ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                          : "bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {bot.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/bots/${bot.id}/edit`}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-primary hover:bg-primary/10 transition-colors"
                        title="Edit"
                      >
                        <span className="material-symbols-outlined text-xl">
                          edit
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(bot.id)}
                        disabled={deletingId === bot.id}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <span className="material-symbols-outlined text-xl">
                          delete
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
