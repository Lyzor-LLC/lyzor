import type { Member } from "@/types/member";

export const members: Member[] = [
  {
    name: "lockfile",
    link: "https://doxiado.dev/",
    github: "doxiado-dev",
    discord_id: "344131223230087177",
    projects: [
      {
        name: "coffin.vip",
        description:
          "The all-in-one Discord bot that brings your server to life with powerful moderation, music, and fun features",
        url: "https://github.com/bot-coffin",
        icon: "https://cdn.discordapp.com/avatars/1363652581355819238/353d5b6b460e2fbe2c04a1c2c60f906d.png?size=4096",
        type: "website" as const,
      },
    ],
  },
  {
    name: "yan",
    link: "https://nova.dev",
    github: "sombrasvivasss",
    discord_id: "1318015940780363821",
  },
  {
    name: "derreick",
    link: "https://duckccy.dev",
    github: "derreick",
    discord_id: "1124737231496683543",
  },
  {
    name: "cache",
    link: "https://dsc.gg/curebot",
    github: "x2dh",
    discord_id: "1243274323402293259",
  },
 
].sort((a, b) => {
  const topOrder = ["lockfile", "yan", "derreick"];
  if (topOrder.includes(a.name) && topOrder.includes(b.name)) return topOrder.indexOf(a.name) - topOrder.indexOf(b.name);
  if (topOrder.includes(a.name)) return -1;
  if (topOrder.includes(b.name)) return 1;
  return (b.projects?.length || 0) - (a.projects?.length || 0);
});