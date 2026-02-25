import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import ProfileActions from "@/components/ProfileActions";
import ProfileImageSection from "@/components/ProfileImageSection";

function computeOnlineStatus(botId: string) {
  const today = new Date().toDateString();
  const hash = (botId + today).split("").reduce((a, b) => {
    a = (a << 5) - a + b.charCodeAt(0);
    return a & a;
  }, 0);
  return Math.abs(hash) % 2 === 0;
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const bot = await prisma.bot.findUnique({
    where: { id: params.id, isActive: true },
  });
  if (!bot) return { title: "Profile | PingFlirt" };
  return { title: `${bot.name} | PingFlirt` };
}

export default async function ProfileDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const bot = await prisma.bot.findUnique({
    where: { id: params.id, isActive: true },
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

  const online = computeOnlineStatus(bot.id);
  const imageUrl = bot.image || "https://via.placeholder.com/600x800?text=No+Image";

  return (
    <div className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark p-8">
        <div className="w-full flex flex-col md:flex-row gap-12 items-start">
          {/* Left: Profile Image */}
          <ProfileImageSection imageUrl={imageUrl} alt={bot.name} />

          {/* Right: Profile Details */}
          <div className="w-full md:w-7/12 py-4">
            <div className="flex flex-col gap-8">
              <div className="space-y-4">
                <div className="flex items-end gap-4">
                  <h2 className="text-5xl font-black text-[#181113] dark:text-white tracking-tight">
                    {bot.name}
                  </h2>
                  {online && (
                    <div className="flex items-center gap-2 mb-2 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                      </span>
                      Active Now
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-bold text-[#181113] dark:text-white">
                  About Me
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                  {bot.bio || "No bio yet."}
                </p>
              </div>

              {interests.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#181113] dark:text-white">
                    Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-5 py-2 rounded-full bg-white dark:bg-slate-800 border border-primary/10 text-gray-700 dark:text-gray-300 text-sm font-medium hover:border-primary/30 transition-colors cursor-default"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6 space-y-4">
                <ProfileActions botId={bot.id} />
                <p className="text-gray-400 text-xs italic flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">
                    schedule
                  </span>
                  Replies may take some time if offline.
                </p>
              </div>
            </div>
          </div>
        </div>
    </div>
  );
}
