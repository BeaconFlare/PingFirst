import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SAMPLE_BOTS = [
  {
    name: "Sarah, 24",
    age: 24,
    bio: "Travel enthusiast and coffee lover. Always looking for the next hidden cafe in the city.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkgYtBRbtDngLZ-SH-odIbisGFdJufuHEhORXcsArj0Zi65eJoyblfd9xUYEHJ1nd017bAyGJ5NuCqYooGEizgRzz5qK2Emj-_kR9Ty0mDYWzno5EVM1KGCIsDNw9UgdID0Ik2Lkuxak9azU26mRsvchlzFIaO2ibczAf7ZD3Apf5QNtBjLgFGU6MD1yfjMU4DHIsEYiyGX_8UVX6rry8o0rqGBh-4gNXOGxt9WWgMZ3-P28hGF30WO-NDrNvJEVq-UCa6w3DTgrw",
    interests: '["Photography","Travel","Coffee Lover","Hiking"]',
  },
  {
    name: "Mike, 28",
    age: 28,
    bio: "Always looking for the next adventure. Weekend hiker and amateur photographer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAeNYaDWmMfiCGrUJ6FiTbtWEjXyU2AzZyVnNJy8VLK6qc80TG4xkNfj1o48qGSqHfaoWsYkZDwZ7faYt1fXuotatljgRLcwiip33-4-nooW8eEUMENsT1VFoEgljfkH3NZk5OInm1_b_9dyjgqSv8p_5cRo9_Ot-4SYI83F9g-yasx1j7PUQRaorCI5ys74f9ZU_QCrFj_CeXN92kQAns-jsbn6wemCe8eS3ewn2dBXLzL3AHiI750z8iHnl7Qqb6_OYqzoLwC5y4",
    interests: '["Hiking","Photography","Adventure"]',
  },
  {
    name: "Elena, 22",
    age: 22,
    bio: "Artist, dreamer, and cat person. Let's talk about art or movies!",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFfu7k-r8mXhfl2TsO74txwzxllue1ylkLEWmUlyWj_0S9--7MqWKcMKvq85YSS7-uH1d9JaLJiYagyGFt3Rc5IpOjC80WZJO-qcVfSsUuDFECPJ53NzXuxS_14dO8k4CSR0SAM9gySneQrphGe7fFQIAdBsJMusZwe6qEIlrgTUGVqi0P9s3B1-rKWP1EwACUkBEs2nostiBLWSJjezv2QJlr2i-tDwGN-hiEGU31ZLrMEvLO3vInc96KrcQNeda6nZAmKce3UdE",
    interests: '["Art","Movies","Cats"]',
  },
  {
    name: "David, 30",
    age: 30,
    bio: "Fitness freak and amateur chef. Can make a mean pasta carbonara.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIdJaVeM8uTdCXw8R905F0d9oPEBhm6uKLwdPKQWp4NgNTiOGiNC8cL7ACCDMIlbi9dxMTrpquauVDvR1gOxQm74gBIdmaN-kCUeZwhTyjSWFQvP5SJeYXHZ5LsztKskyx0enJG1qVBp_czVwcL9xY2s4QVDDXUx1xDsKn1LvXr-MkVRb_5PhxoXrUl7WqPukHHMrR9rmtxtMFCxmT5I3xC_G77xzUnoNG_3XpbHt7SngQwj_9cALAi-AD2jxayA6SM0KXxd6O4Xw",
    interests: '["Fitness","Cooking","Pasta"]',
  },
  {
    name: "Jessica, 26",
    age: 26,
    bio: "Yoga instructor, vegan, and sustainability advocate. Let's go to the farmer's market.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsewJAf3fSYgsoBKJ8NCOhz7ksTd5XRw_MqPH421vbFXbn9hW-qO5cYSQzUvcSIklKMDntGGJgq9cqRjjm_IyALvUy9QdG7HassJokSP0NV0JtI2ZUXHME6_w04ItjeLbwkFjE0baLeWnf88C6D4I66DMjP8URnPPZhJ-5p_9FXbf7hMCxRJ6Bh0ethdBlX9F4bkarZ6i2kRT06cSHQX7KyE2Nna2sFSM1ZTvUU6vAlrtp_1K843tVDCN1xPTV2pGxD7UWuvAnuZ4",
    interests: '["Yoga","Vegan","Sustainability"]',
  },
  {
    name: "Alex, 29",
    age: 29,
    bio: "Tech entrepreneur. I love chess, jazz, and deep conversations over wine.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDg5eReBYzbQSVg3nKTE1Q9OGeejGcjyIFevEJD-EH65LjE-7DBc_tdyTkgN9BJo0mn2kq4u27QfsQ008eaG5UBULhEELSs0sR-_vGd8zuerBQfyuKlg3rK4mMX5FKequwMZ0sN8A_5IaB5rDlxpmiHOVQKuoogLOTsQiYcgdd5Mn7vdgimJVFzq5DjhmYaHRWcuxhn0sOXOVp6jHXUYdIdAr0YJN-DpnIH8asr9Yc4e5Ze1OAoRxE2A2PekaXVG-MbDyYKzgfSB5k",
    interests: '["Chess","Jazz","Wine"]',
  },
  {
    name: "Chloe, 25",
    age: 25,
    bio: "Bookworm and amateur florist. Looking for someone to explore bookstores with.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhZRYHZi_uEdnN3gpbx1ivtKAeA5_Sy7558ehWMO93CnD6mxnSq_jgnwEeT0p75YRwxlcxdFR8ASNpJn6ALA3TmfVmh9YJxx3Qq6Cbv-7kOiaDJT5kXmxT9DDQMtfVqPIS4GeffMpf8tz8--of_PnXf9f8gZ8Z2kyewGbKsXiIi4mRt5Hv4BYRLED36UD7nQtIF8LIqhZv4F4Fq-feqAAImnhV4QgzuHAwU7wLU9KdTMu74v3UVAHyS-mi-RAKd5woCItu5ed6Ttc",
    interests: '["Books","Floristry","Bookstores"]',
  },
  {
    name: "Ryan, 31",
    age: 31,
    bio: "Guitarist in a local band. I love surfing, vinyl records, and craft beer.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuhZBkxwRtxSwBt9yVeDCvyEsYKJNYJ2RUPMcWA7PYU5yHfgga5GZyhQBnHeGpMCKRx0scq2tg26SVR6lDdG_GLT7LGBwZ7dCQEW4_M0RvD3n_PPzY0j9Ru6Y8gnwN8ZmAF_aJY1-OhqCGk6o74zkmjN2WpEFWK3kI59O1AHKJdhQITWb1iKYdpCmcbjKmPn_5wD7c95xSdNTVqeN9nv51d_mvwlbf5No1zpuRyaGRrYwtZWvJVrK6HeAz-4MP_cS9QUvF7ZvZIe8",
    interests: '["Music","Surfing","Vinyl"]',
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@pingflirt.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "admin123";
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.admin.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      password: hashedPassword,
      name: "Admin",
    },
  });
  console.log("Admin created:", admin.email);

  const existingBots = await prisma.bot.count();
  if (existingBots === 0) {
    await prisma.bot.createMany({
      data: SAMPLE_BOTS.map((b) => ({
        name: b.name,
        age: b.age,
        bio: b.bio,
        image: b.image,
        interests: b.interests,
        isActive: true,
      })),
    });
    console.log("Sample bots created:", SAMPLE_BOTS.length);
  } else {
    console.log("Bots already exist, skipping");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
