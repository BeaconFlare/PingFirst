"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

type User = {
  id: string;
  name: string;
  username: string;
  email: string | null;
  credits: number;
  lastCreditReset: string;
  bannedAt: string | null;
  createdAt: string;
  chatCount: number;
};

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      params.set("limit", "100");
      const res = await fetch(`/api/admin/users?${params}`);
      const data = await res.json();
      if (res.ok) {
        setUsers(data.users || []);
      }
    } catch {
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearch(searchInput.trim());
  }

  if (loading && users.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
        <p className="text-slate-500 dark:text-slate-400">Loading users...</p>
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
          placeholder="Search by name, username, or email..."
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
      {users.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-12 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            {search ? "No users match your search." : "No users yet."}
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Name
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Username
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Credits
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Status
                  </th>
                  <th className="text-left py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Chats
                  </th>
                  <th className="text-right py-4 px-6 text-sm font-semibold text-slate-600 dark:text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-100 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-700/30"
                  >
                    <td className="py-4 px-6">
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="font-medium text-slate-900 dark:text-white hover:text-primary"
                      >
                        {user.name}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                      @{user.username}
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-slate-900 dark:text-white">
                        {user.credits} sparks
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                          user.bannedAt
                            ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                            : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                        }`}
                      >
                        {user.bannedAt ? "Banned" : "Active"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-slate-600 dark:text-slate-400">
                      {user.chatCount}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        href={`/admin/users/${user.id}`}
                        className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
                      >
                        View
                        <span className="material-symbols-outlined text-lg">
                          arrow_forward
                        </span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
