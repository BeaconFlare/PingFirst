import BotForm from "../BotForm";

export const metadata = {
  title: "Add Bot | PingFlirt Admin",
};

export default function NewBotPage() {
  return (
    <div className="p-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Add Bot
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Create a new bot profile
        </p>
      </div>
      <BotForm />
    </div>
  );
}
