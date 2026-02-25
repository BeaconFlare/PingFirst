import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import BotForm from "../../BotForm";

export const metadata = {
  title: "Edit Bot | PingFlirt Admin",
};

export default async function EditBotPage({
  params,
}: {
  params: { id: string };
}) {
  const bot = await prisma.bot.findUnique({
    where: { id: params.id },
  });

  if (!bot) {
    notFound();
  }

  let interests: string[] = [];
  try {
    interests = JSON.parse(bot.interests || "[]");
  } catch {
    interests = [];
  }

  return (
    <div className="p-8 w-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Edit Bot
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">
          Update bot profile
        </p>
      </div>
      <BotForm
        bot={{
          id: bot.id,
          name: bot.name,
          age: bot.age,
          bio: bot.bio,
          image: bot.image,
          interests,
          isActive: bot.isActive,
        }}
      />
    </div>
  );
}
