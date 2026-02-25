import Link from "next/link";
import BotsTable from "./BotsTable";

export const metadata = {
  title: "Bots | PingFlirt Admin",
};

export default function AdminBotsPage() {
  return (
    <div className="p-8 w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Bots
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage bot profiles
          </p>
        </div>
        <Link
          href="/admin/bots/new"
          className="inline-flex items-center gap-2 px-4 py-3 bg-primary text-white font-semibold rounded-xl hover:bg-primary/90 transition-colors"
        >
          <span className="material-symbols-outlined">add</span>
          Add Bot
        </Link>
      </div>

      <BotsTable />
    </div>
  );
}
