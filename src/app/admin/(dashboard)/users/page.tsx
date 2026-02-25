import UsersTable from "./UsersTable";

export const metadata = {
  title: "Users | PingFlirt Admin",
};

export default function AdminUsersPage() {
  return (
    <div className="p-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Users
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Manage user accounts
        </p>
      </div>

      <UsersTable />
    </div>
  );
}
