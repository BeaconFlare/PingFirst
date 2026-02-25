"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import { useToast } from "@/components/Toast";
import type { Theme } from "@/lib/theme";

export default function SettingsPage() {
  const toast = useToast();
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<{
    id: string;
    name: string;
    username: string;
    email: string | null;
    credits: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.user) {
          setUser(data.user);
          setName(data.user.name || "");
          setEmail(data.user.email || "");
        }
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const n = localStorage.getItem("pingflirt-notifications");
    if (n !== null) setNotificationsEnabled(n === "true");
    const o = localStorage.getItem("pingflirt-show-online");
    if (o !== null) setShowOnlineStatus(o === "true");
  }, []);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const body: Record<string, unknown> = { name, email };
      if (newPassword) {
        if (newPassword !== confirmPassword) {
          toast.error("New passwords do not match");
          setSaving(false);
          return;
        }
        body.currentPassword = currentPassword;
        body.newPassword = newPassword;
      }
      const res = await fetch("/api/user/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data.user);
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        toast.success("Profile updated");
      } else {
        toast.error(data.error || "Failed to update");
      }
    } catch {
      toast.error("Failed to update");
    } finally {
      setSaving(false);
    }
  };

  const handleNotificationsChange = (v: boolean) => {
    setNotificationsEnabled(v);
    localStorage.setItem("pingflirt-notifications", String(v));
    toast.success(v ? "Notifications enabled" : "Notifications disabled");
  };

  const handleShowOnlineChange = (v: boolean) => {
    setShowOnlineStatus(v);
    localStorage.setItem("pingflirt-show-online", String(v));
    toast.success("Privacy setting updated");
  };

  if (loading) {
    return (
      <div className="w-full min-h-0 overflow-y-auto p-8 flex items-center justify-center">
        <div className="animate-pulse text-slate-400">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="w-full min-h-0 overflow-y-auto p-8 flex flex-col items-center justify-center gap-4">
        <p className="text-slate-500 dark:text-slate-400">Login to access settings</p>
        <Link
          href="/login"
          className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-0 overflow-y-auto p-8">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">
        Settings
      </h1>

      {/* Theme */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">dark_mode</span>
          Appearance
        </h2>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
            Choose light, dark, or system theme
          </p>
          <div className="flex flex-wrap gap-2">
            {(["light", "dark", "system"] as Theme[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheme(t)}
                className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                  theme === t
                    ? "bg-primary text-white"
                    : "bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600"
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Account */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">person</span>
          Account
        </h2>
        <form
          onSubmit={handleSaveProfile}
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Username
            </label>
            <input
              type="text"
              value={user.username}
              disabled
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 cursor-not-allowed"
            />
            <p className="text-xs text-slate-500 mt-1">Username cannot be changed</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
            />
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
              Change password
            </h3>
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Current password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
              <input
                type="password"
                placeholder="Confirm new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Leave blank to keep current password
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </section>

      {/* Notifications */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">notifications</span>
          Notifications
        </h2>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                Push notifications
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Receive updates when someone messages you
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={notificationsEnabled}
              onClick={() => handleNotificationsChange(!notificationsEnabled)}
              className={`relative w-12 h-7 rounded-full transition-colors ${
                notificationsEnabled ? "bg-primary" : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${
                  notificationsEnabled ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">shield</span>
          Privacy
        </h2>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                Show online status
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Let others see when you&apos;re online
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showOnlineStatus}
              onClick={() => handleShowOnlineChange(!showOnlineStatus)}
              className={`relative w-12 h-7 rounded-full transition-colors ${
                showOnlineStatus ? "bg-primary" : "bg-slate-300 dark:bg-slate-600"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${
                  showOnlineStatus ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Account info */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">info</span>
          Account info
        </h2>
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-6 space-y-2">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sparks: <span className="font-medium text-slate-800 dark:text-slate-200">{user.credits}</span>
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sparks reset daily at midnight
          </p>
        </div>
      </section>

      {/* Logout */}
      <section>
        <div className="flex items-center gap-4">
          <div>
            <p className="font-medium text-slate-800 dark:text-slate-200">Log out</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Sign out of your account
            </p>
          </div>
          <button
            type="button"
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" });
              window.location.href = "/";
            }}
            className="px-6 py-3 border border-red-500 text-red-500 rounded-xl font-medium hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            Log out
          </button>
        </div>
      </section>
    </div>
  );
}
