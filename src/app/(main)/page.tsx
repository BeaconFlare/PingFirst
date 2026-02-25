import type { Metadata } from "next";
import ProfilesWithFilters from "@/components/ProfilesWithFilters";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "PingFlirt – Discover profiles",
};

function computeOnlineStatus(botId: string) {
  const today = new Date().toDateString();
  const hash = (botId + today).split("").reduce((a, b) => {
    a = (a << 5) - a + b.charCodeAt(0);
    return a & a;
  }, 0);
  return {
    online: Math.abs(hash) % 2 === 0,
    pulse: Math.abs(hash) % 4 === 0,
  };
}

export default async function HomePage() {
  const bots = await prisma.bot.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  const profiles = bots.map((bot) => {
    const { online, pulse } = computeOnlineStatus(bot.id);
    return {
      id: bot.id,
      name: bot.name,
      slug: bot.id,
      bio: bot.bio,
      image: bot.image || "",
      online,
      pulse,
      age: bot.age,
    };
  });

  return <ProfilesWithFilters profiles={profiles} />;
}
