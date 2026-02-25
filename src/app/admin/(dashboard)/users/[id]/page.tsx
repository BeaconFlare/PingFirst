import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/db";
import UserActions from "./UserActions";

export const metadata = {
  title: "User Detail | PingFlirt Admin",
};

export default async function UserDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const user = await prisma.user.findUnique({
    where: { id: params.id },
    include: {
      _count: { select: { chats: true } },
    },
  });

  if (!user) {
    notFound();
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <Link
          href="/admin/users"
          className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-4"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back to Users
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {user.name}
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          @{user.username}
        </p>
      </div>

      <div className="w-full space-y-6">
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Details
          </h2>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Email
              </dt>
              <dd className="text-slate-900 dark:text-white">
                {user.email || "—"}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Credits
              </dt>
              <dd className="text-slate-900 dark:text-white">
                {user.credits} sparks
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Last credit reset
              </dt>
              <dd className="text-slate-900 dark:text-white">
                {user.lastCreditReset.toLocaleDateString()}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Chats
              </dt>
              <dd className="text-slate-900 dark:text-white">
                {user._count.chats}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Status
              </dt>
              <dd>
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                    user.bannedAt
                      ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                      : "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                  }`}
                >
                  {user.bannedAt ? "Banned" : "Active"}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-500 dark:text-slate-400">
                Joined
              </dt>
              <dd className="text-slate-900 dark:text-white">
                {user.createdAt.toLocaleDateString()}
              </dd>
            </div>
          </dl>
        </div>

        <UserActions
          userId={user.id}
          isBanned={!!user.bannedAt}
          credits={user.credits}
        />
      </div>
    </div>
  );
}
