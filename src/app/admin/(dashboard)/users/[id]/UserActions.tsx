"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/Toast";

export default function UserActions({
  userId,
  isBanned,
  credits,
}: {
  userId: string;
  isBanned: boolean;
  credits: number;
}) {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState<string | null>(null);

  async function handleBan() {
    if (!confirm("Are you sure you want to ban this user?")) return;
    setLoading("ban");
    try {
      const res = await fetch(`/api/admin/users/${userId}/ban`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("User banned");
        router.refresh();
      } else {
        toast.error(data.error || "Failed to ban");
      }
    } catch {
      toast.error("Failed to ban");
    } finally {
      setLoading(null);
    }
  }

  async function handleUnban() {
    setLoading("unban");
    try {
      const res = await fetch(`/api/admin/users/${userId}/unban`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("User unbanned");
        router.refresh();
      } else {
        toast.error(data.error || "Failed to unban");
      }
    } catch {
      toast.error("Failed to unban");
    } finally {
      setLoading(null);
    }
  }

  async function handleResetCredits() {
    if (!confirm("Reset credits to 100?")) return;
    setLoading("reset");
    try {
      const res = await fetch(`/api/admin/users/${userId}/reset-credits`, {
        method: "POST",
      });
      const data = await res.json();
      if (res.ok) {
        toast.success("Credits reset to 100");
        router.refresh();
      } else {
        toast.error(data.error || "Failed to reset credits");
      }
    } catch {
      toast.error("Failed to reset credits");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
        Actions
      </h2>
      <div className="flex flex-wrap gap-3">
        {isBanned ? (
          <button
            onClick={handleUnban}
            disabled={loading !== null}
            className="px-4 py-2 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors disabled:opacity-70"
          >
            {loading === "unban" ? "..." : "Unban"}
          </button>
        ) : (
          <button
            onClick={handleBan}
            disabled={loading !== null}
            className="px-4 py-2 bg-red-600 text-white font-medium rounded-xl hover:bg-red-700 transition-colors disabled:opacity-70"
          >
            {loading === "ban" ? "..." : "Ban User"}
          </button>
        )}
        <button
          onClick={handleResetCredits}
          disabled={loading !== null}
          className="px-4 py-2 bg-primary text-white font-medium rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-70"
        >
          {loading === "reset" ? "..." : "Reset Credits to 100"}
        </button>
      </div>
    </div>
  );
}
